import { useEffect, useState } from "react"

import Navbar from "./components/Navbar"
import SearchBar from "./components/SearchBar"
import NoteCard from "./components/NoteCard"
import NoteModal from "./components/NoteModal"
import EmptyState from "./components/EmptyState"

import { saveNotes, getNotes } from "./utils/localStorage"

import type { Note } from "./types/note"

function App() {

  const [notes, setNotes] = useState<Note[]>([])
  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    setNotes(getNotes())
  }, [])

  useEffect(() => {
    saveNotes(notes)
  }, [notes])

  const addNote = (note: Note) => {
    setNotes([note, ...notes])
  }

  const deleteNote = (id: number) => {
    setNotes(
      notes.filter(note => note.id !== id)
    )
  }

  const filteredNotes = notes.filter(note =>
    note.title
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen pt-28 px-4 sm:px-6 max-w-7xl mx-auto">

      <Navbar
        openModal={() => setShowModal(true)}
      />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {
        filteredNotes.length === 0
        ? <EmptyState />
        : (
          <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
          ">

            {
              filteredNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  deleteNote={deleteNote}
                />
              ))
            }

          </div>
        )
      }

      {
        showModal && (
          <NoteModal
            closeModal={() => setShowModal(false)}
            addNote={addNote}
          />
        )
      }

    </div>
  )
}

export default App