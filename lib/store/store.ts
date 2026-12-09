import { configureStore } from "@reduxjs/toolkit";
import { saveObjectReducer } from "./saveObjectSlice";

export const store = configureStore({
  reducer: {
    saveObject: saveObjectReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
