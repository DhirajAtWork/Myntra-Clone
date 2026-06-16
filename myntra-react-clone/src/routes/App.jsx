import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
import Header from "../components/Header"
import Loader from "../components/Loader"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";
// import FetchItems from "../components/FetchItems"


function App() {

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


  return (
    <>
    <Header />
    {fetchStatus.currentlyFetching ?  <Loader /> : <Outlet />}
    <Footer/>
</>
  )
}

export default App
