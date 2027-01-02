import { configureStore } from "@reduxjs/toolkit";
import leaveReducer from "./leaveSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    leaves: leaveReducer,
    auth: authReducer,
  },
});