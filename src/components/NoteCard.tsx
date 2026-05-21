import type { Note } from "../types/note"

interface NoteCardProps {
  note: Note
  deleteNote: (id: number) => void
}

const colorMap: { [key: string]: string } = {
  pink: "bg-pink-200",
  blue: "bg-blue-200",
  yellow: "bg-yellow-200",
  green: "bg-green-200",
  purple: "bg-purple-200"
}

function NoteCard({
  note,
  deleteNote
}: NoteCardProps) {

  return (
    <div
      className={`
      ${colorMap[note.color]}
      p-5
      rounded-2xl
      shadow-lg
      min-h-[200px]
      hover:-translate-y-2
      hover:rotate-1
      duration-300
      cursor-pointer

      `}
    >

      <div className="
      flex
      justify-between
      items-start
      ">

        <h2 className="
        text-xl
        font-semibold
        ">
          {note.title}
        </h2>

        <button
          onClick={() => deleteNote(note.id)}
          className="text-red-500"
        >
          ✕
        </button>

      </div>

      <p className="
      mt-4
      text-gray-700
      whitespace-pre-wrap
      ">
        {note.content}
      </p>

    </div>
  )
}

export default NoteCard