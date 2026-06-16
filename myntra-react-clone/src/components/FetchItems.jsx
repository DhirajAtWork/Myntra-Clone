import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";

function FetchItems(){
    const fetchStatus = useSelector(state => state.fetchStatus);
    const dispatch = useDispatch();
    console.log(fetchStatus)
    
    useEffect(()=>{

        if(fetchStatus.fetchDone) return ;

        const controller = new AbortController();
        const signal = controller.signal;
        dispatch(fetchStatusActions.markFetchingStarted())
        fetch('http://localhost:8080/items',{signal}).then(res => res.json()).then(({items})=>{

            dispatch(fetchStatusActions.markFetchDone())
            dispatch(fetchStatusActions.markFetchingFinisihed())
            dispatch(itemsActions.addInitialItems(items))

        });

        return () => {
            controller.abort() 
        }

    },[fetchStatus]);


    return <>
        </>
}

export default FetchItems