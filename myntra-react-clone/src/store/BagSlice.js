import {createSlice} from "@reduxjs/toolkit"



let bagSlice = createSlice({
    name:"bag",
    initialState:[],

    reducers:{
        addToBag:(state,action) =>{
            state.push(action.payload)
        },
        removeToBag:(state,action) =>{
            return state.filter((itemId)=> itemId !== action.payload)
        }
    }
})

export const bagActions = bagSlice.actions;
export default bagSlice


