import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
const actGetemploiDeTemps = createAsyncThunk(
    "emploiDeTemps/actGetemploiDeTemps",
    async (id:number, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.get<any>(`api/emplois-de-temps/classe/${id}`);
            return response.data;
        }catch(error){
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
)
export default actGetemploiDeTemps;