import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
import type { TMatiere } from "../../../types/Matiere.type";
type TResponse = TMatiere[]
const actGetMatiere = createAsyncThunk(
    "matiere/actGetMatiere",
    async (_, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.get<TResponse>("api/matieres");
            return response.data;
        }catch(error){
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
)
export default actGetMatiere;