import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
import type { TStudent } from "../../../types/Student.type";
type TResponse = TStudent[]
const actGetetudiant = createAsyncThunk(
    "etudiant/actGetetudiant",
    async (_, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.get<TResponse>("api/users/etudiants");
            return response.data;
        }catch(error){
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
)
export default actGetetudiant;