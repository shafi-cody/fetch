import { configureStore } from "@reduxjs/toolkit";
import fetchReducer from './fetchslice'
export const store = configureStore({
    reducer:{
         fetch : fetchReducer
    }
})