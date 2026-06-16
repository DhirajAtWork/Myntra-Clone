import {createSlice} from "@reduxjs/toolkit"



let itemsSlice = createSlice({
    name:"items",
    initialState:[],
    reducers:{
        addInitialItems:(store,action) =>{
            return action.payload;
        }
    }
})

export const itemsActions = itemsSlice.actions;
export default itemsSlice


