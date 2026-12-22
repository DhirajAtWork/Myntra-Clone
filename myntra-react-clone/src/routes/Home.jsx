import HomeItem from "../components/HomeItem";
import { useDispatch, useSelector } from "react-redux";
import { filtersActions } from "../store/filtersSlice";

function Home() {
  const items = useSelector((store) => store.items);
  const { searchQuery, selectedCategory, wishlist, showWishlistOnly } =
    useSelector((store) => store.filters);
  const dispatch = useDispatch();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    if (showWishlistOnly && !wishlist.includes(item.id)) {
      return false;
    }
    if (selectedCategory !== "All" && item.category !== selectedCategory) {
      return false;
    }
    if (normalizedQuery) {
      const hay = `${item.company} ${item.item_name} ${item.category || ""}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const hasActiveFilter =
    selectedCategory !== "All" || normalizedQuery.length > 0 || showWishlistOnly;

  return (
    <main>
      {hasActiveFilter && (
        <div className="active-filter-bar">
          <span>
            Showing {filteredItems.length}{" "}
            {filteredItems.length === 1 ? "item" : "items"}
            {showWishlistOnly ? " in Wishlist" : ""}
            {selectedCategory !== "All" ? ` · ${selectedCategory}` : ""}
            {normalizedQuery ? ` · "${searchQuery}"` : ""}
          </span>
          <button
            type="button"
            className="btn-clear-filters"
            onClick={() => dispatch(filtersActions.resetFilters())}
          >
            Clear Filters
          </button>
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="status-empty-state">
          <h4>No matching products found</h4>
          <p>Try clearing your search or switching categories.</p>
          <button
            type="button"
            className="btn btn-outline-dark"
            onClick={() => dispatch(filtersActions.resetFilters())}
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="items-container">
          {filteredItems.map((item) => (
            <HomeItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Home;
