import { createSlice } from "@reduxjs/toolkit";

import type { TLoading } from "../../types/Loading.type";
import { isString } from "formik";
import type { TStudent } from "../../types/Student.type";
import actAddEtudaint from "./act/actAddEtudaint";
import actGetetudiant from "./act/actGetEtudaints";

interface IClassesState {
  etudiant: TStudent[];
  loading: TLoading;
  error: string | null;
}

const initialState: IClassesState = {
  etudiant: [],
  loading: "idle",
  error: null,
};

const etudiantsSlice = createSlice({
    name :"etudiant",
    initialState,
    reducers:{

    },
    extraReducers : (builder) =>{
      builder.addCase(actAddEtudaint.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actAddEtudaint.fulfilled, (state) => {
      state.loading = "succeeded";
    });
    builder.addCase(actAddEtudaint.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });

    builder.addCase(actGetetudiant.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetetudiant.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.etudiant = action.payload;
    });
    builder.addCase(actGetetudiant.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    }
})
export default etudiantsSlice.reducer;