import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : [],
};

export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      state.pastes.push(action.payload);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste created successfully");
    },

    updateToPaste: (state, action) => {
      const { _id, title, content } = action.payload;

      const index = state.pastes.findIndex((p) => p._id === _id);

      if (index !== -1) {
        state.pastes[index].title = title;
        state.pastes[index].content = content;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste updated successfully");
      }
    },

    removeFromPaste: (state, action) => {
      state.pastes = state.pastes.filter(
        (p) => p._id !== action.payload
      );
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste removed");
    },

    resetAllPaste: (state) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
      toast.success("All pastes cleared");
    },
  },
});

export const {
  addToPastes,
  updateToPaste,
  removeFromPaste,
  resetAllPaste,
} = pasteSlice.actions;

export default pasteSlice.reducer;
