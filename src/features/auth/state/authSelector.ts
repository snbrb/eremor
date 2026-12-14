import {AuthState} from "../types/authState.ts";

export const selectIsAuthenticated = (state: AuthState) => state.isAuthenticated;
export const selectEmail = (state: AuthState) => state.email;
