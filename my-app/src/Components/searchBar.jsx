import { GrFormSearch } from "react-icons/gr";

function SearchBar() {
  return (
    <div className="input-container">
      <GrFormSearch className="input-icon" />
      <input type="text" placeholder="جستجو کنید" />
    </div>
  );
}

export default SearchBar;