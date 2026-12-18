import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import type {AuthState} from '../types/authState'
import {loginApi, logoutApi} from "../services/authService.ts";

const initialState: AuthState = {
    isAuthenticated: false,
    email: null,
}

export const authSlice = createSlice({
    name: 'auth slice',
    initialState,
    reducers: {
        login: (state, action: PayloadAction<string>) => {
            loginApi()
            state.isAuthenticated = true;
            state.email = action.payload;
        },

        logout: (state) => {
            logoutApi()
            state.isAuthenticated = false;
            state.email = null;
        },
    }
})



export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
