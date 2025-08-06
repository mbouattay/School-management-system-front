import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
import type { Tteacher } from "../../../types/teacher.type";
type TResponse = Tteacher[]
const actGetenseignants = createAsyncThunk(
    "enseignants/actGetenseignants",
    async (_, thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.get<TResponse>("api/users/enseignants");
            return response.data;
        }catch(error){
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
)
export default actGetenseignants;