import { FaUser, FaSearch } from "react-icons/fa";
import { FaBagShopping, FaHeart } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { filtersActions } from "../store/filtersSlice";

const CATEGORIES = ["Men", "Women", "Kids", "Home & Living", "Beauty"];

const Header = () => {
  const bag = useSelector((store) => store.bag);
  const { searchQuery, selectedCategory, wishlist, showWishlistOnly } =
    useSelector((store) => store.filters);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleCategoryClick = (e, category) => {
    e.preventDefault();
    const next = selectedCategory === category ? "All" : category;
    dispatch(filtersActions.setSelectedCategory(next));
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleSearchChange = (e) => {
    dispatch(filtersActions.setSearchQuery(e.target.value));
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleWishlistClick = () => {
    dispatch(filtersActions.toggleShowWishlistOnly());
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  return (
    <header>
      <div className="logo_container">
        <Link
          to="/"
          onClick={() => dispatch(filtersActions.resetFilters())}
        >
          <img
            className="myntra_home"
            src="/images/myntra_logo.webp"
            alt="Myntra Home"
          />
        </Link>
      </div>
      <nav className="nav_bar">
        {CATEGORIES.map((category) => (
          <a
            key={category}
            href={`#${category.toLowerCase().replace(/\s+/g, "-")}`}
            className={selectedCategory === category ? "nav-active" : ""}
            onClick={(e) => handleCategoryClick(e, category)}
          >
            {category}
          </a>
        ))}
        <a
          href="#studio"
          onClick={(e) => {
            e.preventDefault();
            dispatch(filtersActions.resetFilters());
            if (location.pathname !== "/") navigate("/");
          }}
        >
          Studio <sup>New</sup>
        </a>
      </nav>
      <div className="search_bar">
        <span className="search_icon">
          <FaSearch />
        </span>
        <input
          className="search_input"
          placeholder="Search for products, brands and more"
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      <div className="action_bar">
        <div className="action_container">
          <FaUser />
          <span className="action_name">Profile</span>
        </div>

        <button
          type="button"
          className={`action_container action_btn ${
            showWishlistOnly ? "action_active" : ""
          }`}
          onClick={handleWishlistClick}
        >
          <FaHeart />
          <span className="action_name">
            Wishlist{wishlist.length > 0 ? ` (${wishlist.length})` : ""}
          </span>
        </button>

        <Link to="/bag" className="action_container">
          <FaBagShopping />
          <span className="action_name">Bag</span>
          {bag.length > 0 && (
            <span className="bag-item-count">{bag.length}</span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default Header;
