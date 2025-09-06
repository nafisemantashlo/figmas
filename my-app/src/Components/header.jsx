import { FaAppStoreIos } from "react-icons/fa";
import SearchBar from "./searchBar";
import CategoryFilter from "./CategoryFilter";
import { GrFavorite } from "react-icons/gr";
import { MdFavoriteBorder } from "react-icons/md";
import { PiShoppingCartBold } from "react-icons/pi";
function Header() {

    return (
        <div className="header">
            <GrFavorite className="favorite" />
            <PiShoppingCartBold className="shoping" />
            <SearchBar className="search" />
            <CategoryFilter />
            <h2 className="header-text">اپل استور</h2>
            <FaAppStoreIos className="header-icon" />
        </div>
    );
}

export default Header;