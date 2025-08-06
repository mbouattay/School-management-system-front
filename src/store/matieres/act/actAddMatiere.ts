import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
import type { TMatiere } from "../../../types/Matiere.type";
const actAddMatieres = createAsyncThunk(
    "matieres/actAddMatieres",
    async (formData:TMatiere, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.post<TMatiere>("api/matieres",formData);
            console.log(response)
            return response.data;

        }catch(error){
           return rejectWithValue (axiosErrorHandler(error)); 
        }
    }
)
export default actAddMatieres ; 