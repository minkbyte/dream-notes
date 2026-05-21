import { useState } from "react"
import type { Note } from "../types/note"

interface NoteModalProps {
  closeModal: () => void
  addNote: (note: Note) => void
}

function NoteModal({
  closeModal,
  addNote
}: NoteModalProps) {

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [color, setColor] = useState("pink")

  const handleSubmit = () => {

    if (!title || !content) return

    const newNote: Note = {
      id: Date.now(),
      title,
      content,
      color
    }

    addNote(newNote)
    closeModal()
  }

  const colors = [
    "pink",
    "purple",
    "blue",
    "green",
    "yellow"
  ]
const inputColorMap: { [key: string]: string } = {
  pink: "focus:ring-pink-300 focus:border-pink-300",
  purple: "focus:ring-purple-300 focus:border-purple-300",
  blue: "focus:ring-blue-300 focus:border-blue-300",
  green: "focus:ring-green-300 focus:border-green-300",
  yellow: "focus:ring-yellow-300 focus:border-yellow-300"
}
  const buttonColorMap: { [key: string]: string } = {
    pink: "bg-pink-400 hover:bg-pink-500",
    purple: "bg-purple-400 hover:bg-purple-500",
    blue: "bg-blue-400 hover:bg-blue-500",
    green: "bg-green-400 hover:bg-green-500",
    yellow: "bg-yellow-400 hover:bg-yellow-500"
  }

  const colorClasses: { [key: string]: string } = {
    pink: "bg-pink-300",
    purple: "bg-purple-300",
    blue: "bg-blue-300",
    green: "bg-green-300",
    yellow: "bg-yellow-300"
  }

  return (

    <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center px-4">

      <div className="w-full max-w-md rounded-[32px] bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_40px_rgba(0,0,0,0.12)] p-6 sm:p-7">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-semibold text-gray-700">
            New Note
          </h2>

          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-gray-600 text-xl transition"
          >
            ✕
          </button>

        </div>

        {/* Title Input */}
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={` w-full bg-white/70 border border-white/50 rounded-2xl px-4 py-3 outline-none focus:ring-2 mb-4  ${inputColorMap[color]}`}
        />

        {/* Content Input */}
        <textarea
          placeholder="Write your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={`w-full h-36 resize-none bg-white/70 border border-white/50 rounded-2xl px-4 py-3 outline-none focus:ring-2 mb-5 ${inputColorMap[color]}`}
        />

        {/* Color Picker */}
        <div className="mb-6">

          <p className="text-sm text-gray-500 mb-3">
            Pick a color
          </p>

          <div className="flex gap-3">

            {colors.map((item) => (

              <button
                key={item}
                onClick={() => setColor(item)}
                className={`
                  w-8 h-8 rounded-full transition hover:scale-110
                  ${colorClasses[item]}
                  ${color === item ? "ring-2 ring-offset-2 ring-gray-400" : ""}
                `}
              />

            ))}

          </div>

        </div>

        {/* Save Button */}
        <button
          onClick={handleSubmit}
          className={`
            w-full py-3 rounded-2xl
            text-white font-medium
            shadow-md transition duration-300
            hover:scale-[1.02] active:scale-[0.98]
            ${buttonColorMap[color]}
          `}
        >
          Save Note
        </button>

      </div>

    </div>
  )
}

export default NoteModal