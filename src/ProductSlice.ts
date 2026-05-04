import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import ProductDetails from "./ProductDetails"

interface Product{
    title:string,
    description:string

}
interface ProductState{
    items:Product[],
    status:boolean
}
const InitialProducts:ProductState={
    items:[],
    status:false
}

const fetchProducts=createAsyncThunk("products", async ()=>{
   const response=await fetch("https://dummyjson.com/products");
    const jsonresponse=await response.json();
    return jsonresponse.products;

});


const productSlice=createSlice({
    name:'products',
    reducers:{},
    initialState:InitialProducts,
    extraReducers:(builder)=> {
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.items=action.payload;
            state.status=true
        })
    },
})