import type { Note } from "../types/note"

export const saveNotes = (notes: Note[]) => {
  localStorage.setItem(
    "notes",
    JSON.stringify(notes)
  )
}

export const getNotes = () => {

  const notes = localStorage.getItem("notes")

  if (notes) {
    return JSON.parse(notes)
  }

  return []
}