import {createSlice} from "@reduxjs/toolkit"




let fetchStatusSlice = createSlice({
    name:"fetchStatus",
    initialState:{
        fetchDone:false,
        currentlyFetching:false
    },
    reducers:{
        markFetchDone:(state) =>{
            state.fetchDone = true;
        },
        markFetchingStarted:(state)=>{
            state.currentlyFetching = true
        },
        markFetchingFinisihed:(state)=>{
            state.currentlyFetching = false
        }
    }
})

export const fetchStatusActions = fetchStatusSlice.actions;
export default fetchStatusSlice


