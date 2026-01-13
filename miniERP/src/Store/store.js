import { configureStore } from "@reduxjs/toolkit";
import orderReducer from '../Features/orderSlice.js'
import productReducer from '../Features/productSlice.js'

const store=configureStore({
    reducer:{
        order:orderReducer,
        product:productReducer
    }
})

export default store