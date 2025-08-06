import { createSlice } from "@reduxjs/toolkit";
import type { TLoading } from "../../types/Loading.type";
import { isString } from "formik";
import actGetemploiDeTemps from "./act/actGetEmploiDeTemps";
interface IEmploiDeTempsState {
    emploiDeTemps: any
    loading: TLoading;
    error: string | null;
}

const initialState: IEmploiDeTempsState = {
    emploiDeTemps: [],
    loading: "idle",
    error: null,
};

const eemploiDeTempsSlice = createSlice({
    name: "emploiDeTemps",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {

        builder.addCase(actGetemploiDeTemps.pending, (state) => {
            state.loading = "pending";
            state.error = null;
        });
        builder.addCase(actGetemploiDeTemps.fulfilled, (state, action) => {
            state.loading = "succeeded";
            state.emploiDeTemps = action.payload;
        });
        builder.addCase(actGetemploiDeTemps.rejected, (state, action) => {
            state.loading = "failed";
            if (isString(action.payload)) {
                state.error = action.payload;
            }
        });
    }
})
export default eemploiDeTempsSlice.reducer;