import { createSlice } from "@reduxjs/toolkit";
import actAuthLogin from "./act/actAuthLogin";
import type { TLoading } from "../../types/Loading.type";
interface IAuthState {
  accessToken: string | null;
  loading: TLoading;
  error: string | null;
}
const initialState: IAuthState = {
  accessToken: null,
  loading: "idle",
  error: null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authLogout: (state) => {
      state.accessToken = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(actAuthLogin.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    });
    builder.addCase(actAuthLogin.fulfilled, (state,action) => {
      state.loading = "succeeded";
        state.accessToken = action.payload.accessToken;
    });
    builder.addCase(actAuthLogin.rejected, (state, action) => {
      state.loading = "failed";
      if (action.payload && typeof action.payload === "string") {
        state.error = action.payload;
      }
    });

  },
});

export {actAuthLogin };
export const {authLogout } = authSlice.actions;
export default authSlice.reducer;
