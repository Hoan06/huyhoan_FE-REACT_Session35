import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import randomReducer from "../features/counter/randomSlice";
import lightDark from "../features/lightDark/lightDarkSlice";
import blockSlice from "../features/block/blockSlice";
import menuReducer from "../features/menu/menuSlice";
import languageReducer from "../features/language/languageSlice";
import userReducer from "../features/postList/userSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    random: randomReducer,
    lightDark: lightDark,
    row: blockSlice,
    menu: menuReducer,
    language: languageReducer,
    users: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
