import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
import type { TSeance } from "../../../types/Seance.type";

const actAddSeance = createAsyncThunk(
    "seance/actAddSeance",
    async (formData:TSeance, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.post<TSeance>("api/seances",formData);
            console.log(response)
            return response.data;

        }catch(error){
           return rejectWithValue (axiosErrorHandler(error)); 
        }
    }
)
export default actAddSeance ; 