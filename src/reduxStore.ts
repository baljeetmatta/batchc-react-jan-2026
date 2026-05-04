import { configureStore } from "@reduxjs/toolkit";
import countReducer from "./counterSlice"
const store=configureStore({
    reducer:{
        cartCount:countReducer

    }
})
export default store;
//Typescript, Store Type
export type RootState=ReturnType<typeof store.getState>;

