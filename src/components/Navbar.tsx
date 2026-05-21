interface NavbarProps {
  openModal: () => void
}

function Navbar({ openModal }: NavbarProps) {

  return (
    <header
      className="
      fixed
      top-0
      left-0
      right-0
      z-50

      bg-white/60
      backdrop-blur-md
      border-b
      border-white/40

      shadow-[0_2px_12px_rgba(0,0,0,0.04)]
      "
    >

      <div
        className="
        max-w-7xl
        mx-auto

        px-4
        sm:px-6

        py-3

        flex
        items-center
        justify-between
        "
      >

        <div>

          <h1
            className="
            text-gray-700

            text-lg
            sm:text-2xl

            font-semibold

            tracking-wide
            "
          >
            Dream Notes✨
          </h1>

          <p
            className="
            hidden
            sm:block

            text-gray-500
            text-sm
            mt-1
            "
          >
            Capture your ideas beautifully
          </p>

        </div>

        <button
          onClick={openModal}
          className="
          bg-pink-400



          text-white font-bold
          font-medium

          px-4
          py-2

          rounded-full

          text-sm
          sm:text-base

          border
          border-white/50

          shadow-sm

          hover:scale-105
          hover:bg-white
          hover:text-pink-400

          active:scale-95

          transition
          duration-300
          "
        >
          + New
        </button>

      </div>

    </header>
  )
}

export default Navbar