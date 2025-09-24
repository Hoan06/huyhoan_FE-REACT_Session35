import { createSlice } from "@reduxjs/toolkit";

interface NumberState {
  value: number[];
}

const initialState: NumberState = {
  value: [],
};

const numberSlice = createSlice({
  name: "randomNumber",
  initialState,
  reducers: {
    random: (state) => {
      state.value = [];
      state.value.push(Math.ceil(Math.random() * 100));
      state.value.push(Math.ceil(Math.random() * 100));
      state.value.push(Math.ceil(Math.random() * 10));
      state.value.push(Math.ceil(Math.random() * 10));
    },
  },
});

export const { random } = numberSlice.actions;
export default numberSlice.reducer;
