import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import StatusCode from "../utils/StatusCode";

const initialState = {
  data: [],
  status: StatusCode.IDLE
};

const productApiSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // fetchProducts(state, action) {
    //   // ✅ Make sure payload is an array
    //   state.data = Array.isArray(action.payload) ? action.payload : [];
    // },
  },
  extraReducers:(builder)=>{
         builder 
          .addCase(getProducts.pending,(state, action)=>{
            state.status =StatusCode.LOADING;
          })
          .addCase(getProducts.fulfilled,(state, action)=>{
            state.data = action.payload;
            state.status=StatusCode.IDLE
          })
          .addCase(getProducts.rejected,(state, action)=>{
            state.status =StatusCode.ERROR
          })
  }
});

export const { fetchProducts } = productApiSlice.actions;
export default productApiSlice.reducer;

export const getProducts =createAsyncThunk('products/get', async ()=>{
     const res = await fetch("https://fakestoreapi.com/products");
      const result = await res.json(); 
      return result;
})

// ✅ Fixed async thunk
// export function getProducts() {
//   return async function getProductsThunk(dispatch, getState) {
//     try {
//       const res = await fetch("https://fakestoreapi.com/products");
//       const result = await res.json(); // ✅ You must await here!
//       dispatch(fetchProducts(result)); // ✅ This will now be an array
//     } catch (error) {
//       console.error("Failed to fetch products:", error);
//       dispatch(fetchProducts([])); // fallback
//     }
//   };
// }
