import { createSlice } from "@reduxjs/toolkit";
import type { TLoading } from "../../types/Loading.type";
import { isString } from "formik";
import actAddNote from "./act/actAddNote";
import actGetNote from "./act/actGetNote";
interface INotesState {
    notes: any;
    loading: TLoading;
    error: string | null;
}
const initialState: INotesState = {
    notes: [],
    loading: "idle",
    error: null,
};
const NotesSlice = createSlice({
    name: "Notes",
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        builder.addCase(actAddNote.pending, (state) => {
            state.loading = "pending";
            state.error = null;
        });
        builder.addCase(actAddNote.fulfilled, (state) => {
            state.loading = "succeeded";
        });
        builder.addCase(actAddNote.rejected, (state, action) => {
            state.loading = "failed";
            if (isString(action.payload)) {
                state.error = action.payload;
            }
        });

        builder.addCase(actGetNote.pending, (state) => {
            state.loading = "pending";
            state.error = null;
        });
        builder.addCase(actGetNote.fulfilled, (state, action) => {
            state.loading = "succeeded";
            state.notes = action.payload;
        });
        builder.addCase(actGetNote.rejected, (state, action) => {
            state.loading = "failed";
            if (isString(action.payload)) {
                state.error = action.payload;
            }
        });



    }
})

export default NotesSlice.reducer;