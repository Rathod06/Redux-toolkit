import { configureStore } from "@reduxjs/toolkit";
import cartSlice from './cartSlice';
import { fetchProducts } from "./ProductApislice";
import productApiSlice from './ProductApislice'


const store = configureStore({
    reducer:{
        cart: cartSlice,
        products: productApiSlice
    }
});

export default store;