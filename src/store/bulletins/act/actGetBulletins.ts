import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
const actGetBulletins= createAsyncThunk(
    "bulletins/actGetBulletins",
    async ({ classeId,trimester,}: { classeId: number; trimester: string },thunkAPI) => {
        const { rejectWithValue } = thunkAPI;
        try {
            const response = await axios.get<any>(
                `api/bulletins/by-classe?`,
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

export default actGetBulletins;
