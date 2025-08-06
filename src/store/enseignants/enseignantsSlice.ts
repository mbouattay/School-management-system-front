import { createSlice } from "@reduxjs/toolkit";
import type { TLoading } from "../../types/Loading.type";
import { isString } from "formik";
import type { Tteacher } from "../../types/teacher.type";
import actAddEnseignants from "./act/actAddEnseignants";
import actGetenseignants from "./act/actGetEnseignants";

interface IEnseignantsState {
    enseignants: Tteacher[];
    loading: TLoading;
    error: string | null;
}

const initialState: IEnseignantsState = {
    enseignants: [],
    loading: "idle",
    error: null,
};

const enseignantsSlice = createSlice({
    name: "enseignants",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(actAddEnseignants.pending, (state) => {
            state.loading = "pending";
            state.error = null;
        });
        builder.addCase(actAddEnseignants.fulfilled, (state) => {
            state.loading = "succeeded";
        });
        builder.addCase(actAddEnseignants.rejected, (state, action) => {
            state.loading = "failed";
            if (isString(action.payload)) {
                state.error = action.payload;
            }
        });

        builder.addCase(actGetenseignants.pending, (state) => {
            state.loading = "pending";
            state.error = null;
        });
        builder.addCase(actGetenseignants.fulfilled, (state, action) => {
            state.loading = "succeeded";
            state.enseignants = action.payload;
        });
        builder.addCase(actGetenseignants.rejected, (state, action) => {
            state.loading = "failed";
            if (isString(action.payload)) {
                state.error = action.payload;
            }
        });
    }
})
export default enseignantsSlice.reducer;