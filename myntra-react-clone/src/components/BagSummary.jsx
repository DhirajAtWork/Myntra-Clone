import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/BagSlice";

const API_BASE = (import.meta.env.VITE_API_URL || "").trim().replace(/\/$/, "");

function BagSummary({ onOrderPlaced }) {
  const CONVENIENCE_FEES = 99;
  const bag = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);
  const dispatch = useDispatch();
  const [placing, setPlacing] = useState(false);
  const [orderError, setOrderError] = useState(null);

  const finalItems = items.filter((item) => bag.includes(item.id));

  let totalMRP = 0;
  let totalDiscount = 0;

  finalItems.forEach((bagItem) => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price;
  });

  const convenienceFee = finalItems.length > 0 ? CONVENIENCE_FEES : 0;
  const finalPayment = totalMRP - totalDiscount + convenienceFee;

  const handlePlaceOrder = async () => {
    if (finalItems.length === 0 || placing) return;
    setPlacing(true);
    setOrderError(null);

    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: finalItems.map((item) => ({
            id: item.id,
            item_name: item.item_name,
            company: item.company,
            current_price: item.current_price,
            original_price: item.original_price,
            image: item.image,
          })),
          totalMRP,
          totalDiscount,
          convenienceFee,
          finalPayment,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to place order.");
      }

      dispatch(bagActions.clearBag());
      if (onOrderPlaced) {
        onOrderPlaced(data.order?._id || "MYNTRA-ORDER");
      }
    } catch (err) {
      setOrderError(err.message || "Could not place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="bag-summary">
      <div className="bag-details-container">
        <div className="price-header">
          PRICE DETAILS ({finalItems.length}{" "}
          {finalItems.length === 1 ? "Item" : "Items"})
        </div>
        <div className="price-item">
          <span className="price-item-tag">Total MRP</span>
          <span className="price-item-value">₹{totalMRP}</span>
        </div>
        <div className="price-item">
          <span className="price-item-tag">Discount on MRP</span>
          <span className="price-item-value priceDetail-base-discount">
            -₹{totalDiscount}
          </span>
        </div>
        <div className="price-item">
          <span className="price-item-tag">Convenience Fee</span>
          <span className="price-item-value">₹{convenienceFee}</span>
        </div>
        <hr />
        <div className="price-footer">
          <span className="price-item-tag">Total Amount</span>
          <span className="price-item-value">₹{finalPayment}</span>
        </div>
      </div>

      {orderError && <p className="order-error-msg">{orderError}</p>}

      <button
        type="button"
        className="btn-place-order"
        disabled={placing || finalItems.length === 0}
        onClick={handlePlaceOrder}
      >
        <div className="css-xjhrni">
          {placing ? "PLACING ORDER..." : "PLACE ORDER"}
        </div>
      </button>
    </div>
  );
}

export default BagSummary;
