import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
const actGetOneBulletin= createAsyncThunk(
    "bulletins/actGetOneBulletin",
    async ({ etudiantId,trimester,}: { etudiantId: number; trimester: string },thunkAPI) => {
        const { rejectWithValue } = thunkAPI;
        try {
            const response = await axios.get<any>(
                `api/bulletins/by-etudiant?`,
                {
                    params: {
                        etudiantId,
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

export default actGetOneBulletin;
