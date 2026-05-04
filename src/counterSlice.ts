import { createSlice } from "@reduxjs/toolkit";
import type{PayloadAction} from "@reduxjs/toolkit";
//carts,userAuth,favourites
interface CartCount{
    value:number
}
const initialCart:CartCount={
    value:0
}
const counterSlice=createSlice({
    name:'cartCount',
    initialState:initialCart,
    reducers:{
        increment:(state)=>{
            state.value+=1;
        },
         decrement:(state)=>{
            state.value-=1;
        },
        incrementByAmount:(state,action:PayloadAction<number>)=>{

                state.value+=action.payload;
        }
        

    }


})
export const {increment,decrement,incrementByAmount}=counterSlice.actions;
export default counterSlice.reducer;
