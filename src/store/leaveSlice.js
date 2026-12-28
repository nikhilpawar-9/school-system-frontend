import { createSlice } from "@reduxjs/toolkit";

const LEAVES_KEY = "school_leave_requests";

const loadLeaves = () => {
  try {
    return JSON.parse(localStorage.getItem(LEAVES_KEY)) || [];
  } catch {
    return [];
  }
};

const leaveSlice = createSlice({
  name: "leaves",
  initialState: {
    requests: loadLeaves(),
  },
  reducers: {
    addLeaveRequest: (state, action) => {
      state.requests.unshift(action.payload);   //puts the newest request at the top
      localStorage.setItem(LEAVES_KEY, JSON.stringify(state.requests));
    },
    updateLeaveStatus: (state, action) => {
      const { id, status } = action.payload;
      const item = state.requests.find((req) => req.id === id);
      if (item) {
        item.status = status;
        localStorage.setItem(LEAVES_KEY, JSON.stringify(state.requests));
      }
    },
  },
});

export const { addLeaveRequest, updateLeaveStatus } = leaveSlice.actions;
export default leaveSlice.reducer;