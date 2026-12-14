import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DashboardState } from "../types/dashboardState";
import type { User } from "../types/userType";

const initialState: DashboardState = {
    users: [],
    selectedUserId: null,
    sidebarOpen: true,
};

// Immer (built into createSlice) turns these "mutations" into immutable updates.
// In each reducer, either mutate the draft or return a new value, never both.
export const dashboardSlice = createSlice({
    name: "dashboard",
    initialState,
    reducers: {
        setUsers: (state, action: PayloadAction<User[]>) => {
            state.users = action.payload;
        },

        addUser: (state, action: PayloadAction<User>) => {
            state.users.push(action.payload);
        },

        removeUser: (state, action: PayloadAction<number>) => {
            state.users = state.users.filter(user => user.id !== action.payload);

            // don't leave a selection pointing at a removed user
            if (state.selectedUserId === action.payload) {
                state.selectedUserId = null;
            }
        },

        selectUser: (state, action: PayloadAction<number | null>) => {
            state.selectedUserId = action.payload;
        },

        toggleSidebar: (state) => {
            state.sidebarOpen = !state.sidebarOpen;
        },
    },
});

export const { setUsers, addUser, removeUser, selectUser, toggleSidebar } = dashboardSlice.actions;

export default dashboardSlice.reducer;
