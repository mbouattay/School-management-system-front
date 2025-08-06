import { createSlice} from "@reduxjs/toolkit";
import type { TLoading } from "../../types/Loading.type";
import { isString } from "formik";

import actGetBulletins from "./act/actGetBulletins";
import actGetStatsMoyenne from "./act/actGetStatsMoyenne";
import actGetOneBulletin from "./act/actGetOneBulletin";

interface IBulletinsState {
  Bulletins: any[];
  loading: TLoading;
  error: string | null;
  statsMoyenne: any;
  bulletinDetails: any | null
  
}

const initialState: IBulletinsState = {
  Bulletins: [],
  loading: "idle",
  error: null,
  statsMoyenne: null,
  bulletinDetails: null
};

const classesSlice = createSlice({
    name :"classes",
    initialState,
    reducers:{
    },
    extraReducers : (builder) =>{
    builder.addCase(actGetBulletins.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetBulletins.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.Bulletins = action.payload;
    });
    builder.addCase(actGetBulletins.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });

    builder.addCase(actGetStatsMoyenne.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetStatsMoyenne.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.statsMoyenne = action.payload;
    });
    builder.addCase(actGetStatsMoyenne.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
     builder.addCase(actGetOneBulletin.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetOneBulletin.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.bulletinDetails = action.payload;
    });
    builder.addCase(actGetOneBulletin.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    }
})
export default classesSlice.reducer;