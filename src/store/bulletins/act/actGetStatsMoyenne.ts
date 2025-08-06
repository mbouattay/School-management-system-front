import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
const actGetStatsMoyenne= createAsyncThunk(
    "bulletins/actGetStatsMoyenne",
    async ({ classeId,trimester,}: { classeId: number; trimester: string },thunkAPI) => {
        const { rejectWithValue } = thunkAPI;
        try {
            const response = await axios.get<any>(
                `api/bulletins/stats-moyenne?`,
                {
                    params: {
                        classeId,
                        trimester,
                    },
                }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
);

export default actGetStatsMoyenne;
