import { createSlice } from "@reduxjs/toolkit";

interface BlockState {
  value: string;
}

const initialState: BlockState = {
  value: "column",
};

const blockSlice = createSlice({
  name: "blockWarp",
  initialState,
  reducers: {
    row: (state) => {
      if (state.value === "column") {
        state.value = "flex";
      } else {
        state.value = "column";
      }
    },
  },
});

export const { row } = blockSlice.actions;
export default blockSlice.reducer;
