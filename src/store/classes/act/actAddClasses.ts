import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
import type { TClasses } from "../../../types/Classes.type";
const actAddClasses = createAsyncThunk(
    "classes/actAddClasses",
    async (formData:TClasses, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.post<TClasses>("api/classes",formData);
            console.log(response)
            return response.data;

        }catch(error){
           return rejectWithValue (axiosErrorHandler(error)); 
        }
    }
)
export default actAddClasses ; 