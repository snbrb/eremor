import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/state/authSlice";
import dashboardReducer from "../features/dashboard/state/dashboardSlice";
import loggerMiddleware from "./middleware/loggerMiddleware.ts";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
    },
    middleware:
        (getDefaultMiddleware) => getDefaultMiddleware().concat(loggerMiddleware)
});



// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store