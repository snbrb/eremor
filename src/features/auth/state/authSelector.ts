import {RootState} from "../../../app/store.ts";

export const selectIsAuthenticated = (state: RootState) =>
    state.auth.isAuthenticated;


export const selectEmail = (state: RootState) =>
    state.auth.email;
