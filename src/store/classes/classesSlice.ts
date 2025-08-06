import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TClasses } from "../../types/Classes.type";
import type { TLoading } from "../../types/Loading.type";
import { isString } from "formik";
import actAddClasses from "./act/actAddClasses";
import actGetClasses from "./act/actGetClasses";

interface IClassesState {
  records: TClasses[];
  loading: TLoading;
  error: string | null;
  selectedClasseId?: number;
  classeName?: string | null;
}

const initialState: IClassesState = {
  records: [],
  loading: "idle",
  error: null,
  selectedClasseId: undefined,
  classeName: null,
};

const classesSlice = createSlice({
    name :"classes",
    initialState,
    reducers:{
      setClasseId: (state, action: PayloadAction<number>) => {
        state.selectedClasseId = action.payload;
      },
    },
    extraReducers : (builder) =>{
      builder.addCase(actAddClasses.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actAddClasses.fulfilled, (state) => {
      state.loading = "succeeded";
    });
    builder.addCase(actAddClasses.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });

    builder.addCase(actGetClasses.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetClasses.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.records = action.payload;
    });
    builder.addCase(actGetClasses.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    }
})
export const { setClasseId } = classesSlice.actions;
export default classesSlice.reducer;