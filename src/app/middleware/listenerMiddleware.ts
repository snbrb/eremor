import { createListenerMiddleware } from "@reduxjs/toolkit";
import { login } from "../../features/auth/state/authSlice";
import { fetchUsers } from "../../features/dashboard/state/dashboardThunks";
import type { AppDispatch, RootState } from "../store";

export const listenerMiddleware = createListenerMiddleware();

// Typed so listenerApi.dispatch / getState know about RootState and thunks
export const startAppListening = listenerMiddleware.startListening.withTypes<
    RootState,
    AppDispatch
>();

startAppListening({
    actionCreator: login,

    effect: async (_action, listenerApi) => {
        await listenerApi.dispatch(fetchUsers());
    },
});
