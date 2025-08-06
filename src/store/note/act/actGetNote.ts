import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosErrorHandler from "../../../utils/axiosErrorHandler";
const actGetNote = createAsyncThunk(
    "notes/actGetNote",
    async ({ matiereId,classeId,}: { matiereId: number; classeId: number },thunkAPI) => {
        const { rejectWithValue } = thunkAPI;
        try {
            const response = await axios.get<any>(
                `/api/notes/by-matiere-classe`,
                {
                    params: {
                        matiereId,
                        classeId,
                    },
                }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(axiosErrorHandler(error));
        }
    }
);

export default actGetNote;
