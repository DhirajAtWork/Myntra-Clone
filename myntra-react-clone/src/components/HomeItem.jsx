import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/BagSlice";
import { filtersActions } from "../store/filtersSlice";
import { IoMdAddCircleOutline } from "react-icons/io";
import { AiFillDelete } from "react-icons/ai";
import { FaHeart, FaRegHeart } from "react-icons/fa";

function normalizeImagePath(img) {
  if (!img) return "/images/1.jpg";
  if (img.startsWith("http") || img.startsWith("/")) return img;
  return `/${img}`;
}

function HomeItem({ item }) {
  const bag = useSelector((store) => store.bag);
  const wishlist = useSelector((store) => store.filters.wishlist);

  const elemFound = bag.includes(item.id);
  const isWishlisted = wishlist.includes(item.id);

  const dispatch = useDispatch();

  const handleAddToBag = () => {
    dispatch(bagActions.addToBag(item.id));
  };

  const handleRemove = () => {
    dispatch(bagActions.removeToBag(item.id));
  };

  const handleToggleWishlist = () => {
    dispatch(filtersActions.toggleWishlistItem(item.id));
  };

  return (
    <div className="item-container">
      <div className="item-image-wrapper">
        <img
          className="item-image"
          src={normalizeImagePath(item.image)}
          alt={item.item_name}
        />
        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? "wishlisted" : ""}`}
          onClick={handleToggleWishlist}
          aria-label="Toggle wishlist"
        >
          {isWishlisted ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>
      <div className="rating">
        {item.rating?.stars ?? 0} ⭐ | {item.rating?.count ?? 0}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
        <span className="current-price">Rs {item.current_price}</span>
        <span className="original-price">Rs {item.original_price}</span>
        <span className="discount">{item.discount_percentage}% OFF</span>
      </div>
      {!elemFound ? (
        <button
          type="button"
          className="btn btn-success btn-add-bag"
          onClick={handleAddToBag}
        >
          <IoMdAddCircleOutline /> Add to Bag
        </button>
      ) : (
        <button
          type="button"
          className="btn btn-danger btn-add-bag"
          onClick={handleRemove}
        >
          <AiFillDelete /> Remove
        </button>
      )}
    </div>
  );
}

export default HomeItem;
