import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TLoading } from "../../types/Loading.type";
import type { TMatiere } from "../../types/Matiere.type";
import actAddMatieres from "./act/actAddMatiere";
import { isString } from "formik";
import actGetMatiere from "./act/actGetMatiere";

interface IMatieresState {
    matieres: TMatiere[];
    loading: TLoading;
    error: string | null;
    selectedMatiereId?: number;
  }
  
  const initialState: IMatieresState = {
    matieres: [],
    loading: "idle",
    error: null,
    selectedMatiereId:undefined , 
  };
  const matieresSlice = createSlice({
    name :"matieres",
    initialState,
    reducers:{
         setMatiereId: (state, action: PayloadAction<number>) => {
        state.selectedMatiereId = action.payload;
      },
    },
    extraReducers : (builder) =>{
      builder.addCase(actAddMatieres.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actAddMatieres.fulfilled, (state) => {
      state.loading = "succeeded";
    });
    builder.addCase(actAddMatieres.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });
    builder.addCase(actGetMatiere.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actGetMatiere.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.matieres = action.payload;
    });
    builder.addCase(actGetMatiere.rejected, (state, action) => {
      state.loading = "failed";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    });

   
    }
})
export const {setMatiereId}=matieresSlice.actions ; 
export default matieresSlice.reducer;