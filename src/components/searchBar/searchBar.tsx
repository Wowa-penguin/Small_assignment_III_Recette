import "./searchBar.css";

interface SearchProps {
  value: string;
  onChange: (text: string) => void;
}

const SearchBar = ({ value, onChange }: SearchProps) => {
  return (
    <div className="search-bar-perent">
      <div className="search-bar">
        <img src="/search-icon.png" alt="icon" />
        <input
          type="text"
          placeholder="Search for recipes"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <p>Explore Rrcipes</p>
    </div>
  );
};

export default SearchBar;
