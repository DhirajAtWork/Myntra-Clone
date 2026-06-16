import { useDispatch,useSelector } from "react-redux"

function BagSummary(){
  const CONVENIENCE_FEES = 99;
  const bag = useSelector(store=>store.bag)
  const items = useSelector(store=>store.items)
   const finalItems = items.filter(item =>{
    const itemIndex = bag.indexOf(item.id)
    return itemIndex >= 0;
  })
  console.log(finalItems)

    let totalMRP = 0;
  let totalDiscount = 0;

finalItems.forEach(bagItem => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price + CONVENIENCE_FEES;
  });

  let finalPayment = totalMRP - totalDiscount;

  console.log(totalMRP,totalDiscount)


    const bagSummary = {
        totalItem:bag.length,
        totalMRP,
        totalDiscount,
        finalPayment,
    }
        return <div className="bag-summary">

        <div className="bag-details-container">
    <div className="price-header">PRICE DETAILS {bagSummary.totalItem} Items </div>
    <div className="price-item">
      <span className="price-item-tag">Total MRP</span>
      <span className="price-item-value">₹{bagSummary.totalMRP}</span>
    </div>
    <div className="price-item">
      <span className="price-item-tag">Discount on MRP</span>
      <span className="price-item-value priceDetail-base-discount">-₹{bagSummary.totalDiscount}</span>
    </div>
    <div className="price-item">
      <span className="price-item-tag">Convenience Fee</span>
      <span className="price-item-value">₹{CONVENIENCE_FEES}</span>
    </div>
    <hr/>
    <div className="price-footer">
      <span className="price-item-tag">Total Amount</span>
      <span className="price-item-value">₹{bagSummary.finalPayment}</span>
    </div>
  </div>
  <button className="btn-place-order">
    <div className="css-xjhrni">PLACE ORDER</div>
  </button>
          </div>
}

export default BagSummary;