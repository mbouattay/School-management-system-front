import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";

const actAddEtudaint = createAsyncThunk(
    "etudiant/actAddEtudaint",
    async (formData:any, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.post<any>("api/users/register",formData);
            console.log(response)
            return response.data;

        }catch(error){
           return rejectWithValue (axiosErrorHandler(error)); 
        }
    }
)
export default actAddEtudaint ; 