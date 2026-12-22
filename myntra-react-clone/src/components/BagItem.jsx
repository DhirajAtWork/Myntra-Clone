import { useDispatch } from "react-redux";
import { bagActions } from "../store/BagSlice";
import { AiFillDelete } from "react-icons/ai";

function normalizeImagePath(img) {
  if (!img) return "/images/1.jpg";
  if (img.startsWith("http") || img.startsWith("/")) return img;
  return `/${img}`;
}

function BagItem({ item }) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(bagActions.removeToBag(item.id));
  };

  return (
    <div className="bag-item-container">
      <div className="item-left-part">
        <img
          className="bag-item-img"
          src={normalizeImagePath(item.image)}
          alt={item.item_name}
        />
      </div>
      <div className="item-right-part">
        <div className="company">{item.company}</div>
        <div className="item-name">{item.item_name}</div>
        <div className="price-container">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount-percentage">
            ({item.discount_percentage}% OFF)
          </span>
        </div>
        <div className="return-period">
          <span className="return-period-days">
            {item.return_period ?? 14} days
          </span>{" "}
          return available
        </div>
        <div className="delivery-details">
          Delivery by{" "}
          <span className="delivery-details-days">
            {item.delivery_date || "3-5 Business Days"}
          </span>
        </div>
      </div>

      <div
        className="remove-from-cart"
        onClick={handleRemove}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && handleRemove()}
        aria-label="Remove item"
      >
        <AiFillDelete />
      </div>
    </div>
  );
}

export default BagItem;
