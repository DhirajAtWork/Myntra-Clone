import { useDispatch,useSelector } from "react-redux"
import { bagActions } from "../store/BagSlice"
import { IoMdAddCircleOutline } from "react-icons/io";

import { AiFillDelete } from "react-icons/ai";

function HomeItem({item}){

    const bag = useSelector(store=>store.bag)

    const elemFound = bag.findIndex((itemId)=> itemId === item.id) >= 0;

    const dispatch =  useDispatch()
    const handleAddToBag = ()=>{
        dispatch(bagActions.addToBag(item.id))
    }

    const handleRemove = ()=>{
        dispatch(bagActions.removeToBag(item.id))
    }
    return <div className="item-container">
      <img className="item-image" src={item.image} alt="item image" />
      <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">{item.discount_percentage}% OFF</span>
      </div>
      {!elemFound ?
      <button className=" btn btn-success btn-add-bag" onClick={()=>handleAddToBag()}><IoMdAddCircleOutline/>Add to Bag</button>:
      <button type="button" class="btn btn-danger btn-add-bag" onClick={()=>handleRemove()}><AiFillDelete />Remove</button>}
    </div>
}

export default HomeItem