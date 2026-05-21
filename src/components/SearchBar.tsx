interface SearchBarProps {
  search: string
  setSearch: (value: string) => void
}

function SearchBar({
  search,
  setSearch
}: SearchBarProps) {

  return (
    <input
      type="text"
      placeholder="Search notes..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="
      w-full
      p-4
      rounded-2xl
      bg-white/40
      backdrop-blur-md
      border
      border-white/20
      outline-none
      mb-8
      "
    />
  )
}

export default SearchBar