import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/state/authSlice";
import dashboardReducer from "../features/dashboard/state/dashboardSlice";
import loggerMiddleware from "./middleware/loggerMiddleware.ts";
import { listenerMiddleware } from "./middleware/listenerMiddleware";
import {postApi} from "../shared/api/api.ts";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
        [postApi.reducerPath]: postApi.reducer,


    },
    middleware:
        (getDefaultMiddleware) => getDefaultMiddleware().prepend(listenerMiddleware.middleware, postApi.middleware).concat(loggerMiddleware)
});



// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store