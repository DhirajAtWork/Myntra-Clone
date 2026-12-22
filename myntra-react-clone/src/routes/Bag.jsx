import { useState } from "react";
import { Link } from "react-router-dom";
import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";
import { useSelector } from "react-redux";

function Bag() {
  const bag = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);
  const [placedOrderId, setPlacedOrderId] = useState(null);

  const finalItems = items.filter((item) => bag.includes(item.id));

  if (placedOrderId) {
    return (
      <main className="status-empty-state">
        <h3>Order Confirmed!</h3>
        <p>
          Thank you for shopping with Myntra Clone. Your order ID is{" "}
          <strong>{placedOrderId}</strong>.
        </p>
        <Link to="/" className="btn btn-dark">
          Continue Shopping
        </Link>
      </main>
    );
  }

  if (finalItems.length === 0) {
    return (
      <main className="status-empty-state">
        <h3>Hey, it feels so light!</h3>
        <p>There is nothing in your bag. Let&apos;s add some items.</p>
        <Link to="/" className="btn btn-outline-danger">
          ADD ITEMS FROM SHOP
        </Link>
      </main>
    );
  }

  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalItems.map((item) => (
            <BagItem key={item.id} item={item} />
          ))}
        </div>
        <BagSummary onOrderPlaced={(id) => setPlacedOrderId(id)} />
      </div>
    </main>
  );
}

export default Bag;
