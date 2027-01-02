// holds user tokens

import { createSlice } from "@reduxjs/toolkit";

const getInitialUser = () => {
  try {
    const saved = localStorage.getItem("school_user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const initialState = {
  tokenData: localStorage.getItem("token") || null,
  user: getInitialUser(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthCredentials: (state, action) => {
      const { token, user } = action.payload;
      state.tokenData = token || null;
      state.user = user || null;

      if (token) localStorage.setItem("token", token);
      if (user) localStorage.setItem("school_user", JSON.stringify(user));
    },
    clearAuthCredentials: (state) => {
      state.tokenData = null;
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("school_user");
    },
  },
});

export const { setAuthCredentials, clearAuthCredentials } = authSlice.actions;
export default authSlice.reducer;