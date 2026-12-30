import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUser = createAsyncThunk(
    "user/fetchUser",
    async()=>{
        let response = await axios.get("https://api.postalpincode.in/pincode/110001")
        return response.data[0]

    }
)

const fetchSlice = createSlice({
    name:"frtch",
    initialState:{
        users:[],
        loading : false,
        error: null

    },
    extraReducers:(builder)=>{
         builder
         .addCase(fetchUser.pending,(state)=>{
            state.loading = true
         })
         .addCase(fetchUser.fulfilled,(state,action)=>{
            state.loading = false
            state.users = action.payload.PostOffice
         })
         .addCase(fetchUser.rejected,(state)=>{
             state.loading = false
             state.error = 'somethimg went wrog'
             
         })
    }


})
export default fetchSlice.reducer