import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
import type { TClasses } from "../../../types/Classes.type";
type TResponse = TClasses[]
const actGetClasses = createAsyncThunk(
    "classes/actGetClasses",
    async (_, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.get<TResponse>("api/classes");
            return response.data;
        }catch(error){
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
)
export default actGetClasses;