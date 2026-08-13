import { Search } from "lucide-react";
interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

function SearchBar({ search, setSearch }: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2">
      <Search size={18} className="text-gray-400" />

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search jobs..."
        className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
      />
    </div>
  );
}

export default SearchBar;
