import { createSlice } from "@reduxjs/toolkit";

interface LightState {
  value: string;
}

const initialState: LightState = {
  value: "white",
};

const lightDarkSlice = createSlice({
  name: "lightDark",
  initialState,
  reducers: {
    change: (state) => {
      if (state.value === "white") {
        state.value = "black";
      } else {
        state.value = "white";
      }
    },
  },
});

export const { change } = lightDarkSlice.actions;
export default lightDarkSlice.reducer;
