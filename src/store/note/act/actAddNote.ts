import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
const actAddNote = createAsyncThunk(
    "Notes/actAddNote",
    async (formData:any, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.post<any>("api/notes",formData);
            return response.data;
        }catch(error){
           return rejectWithValue (axiosErrorHandler(error)); 
        }
    }
)
export default actAddNote ; 