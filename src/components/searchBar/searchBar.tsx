import "./searchBar.css";

const SearchBar = () => {
  return (
    <div className="search-bar-perent">
      <div className="search-bar">
        <img src="/search-icon.png" alt="icon" />
        <input type="text" name="" placeholder="Search for recipes" id="" />
      </div>
      <p>Explore Rrcipes</p>
    </div>
  );
};

export default SearchBar;
