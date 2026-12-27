import { configureStore } from "@reduxjs/toolkit";
import logger from "redux-logger";

import auth from "./slices/authSlice";
import users from "./slices/usersSlice";

// Redux Toolkit already includes redux-thunk, so async thunks work out of the box.
export const store = configureStore({
  reducer: { auth, users },
  middleware: (getDefaultMiddleware) =>
    import.meta.env.DEV
      ? getDefaultMiddleware().concat(logger)
      : getDefaultMiddleware(),
});
