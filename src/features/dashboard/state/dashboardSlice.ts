import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DashboardState } from "../types/dashboardState";
import type { User } from "../types/userType";
import { fetchUsers } from "./dashboardThunks";

const initialState: DashboardState = {
    users: [],
    selectedUserId: null,
    sidebarOpen: true,
    loading: false,
    error: null,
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

    // reducers for actions defined outside this slice (here: the fetchUsers thunk)
    extraReducers: (builder) => {
        console.log('called actions')
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;     // clear the previous failure on retry
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;

                // cancelled by the user (promise.abort()): not an error, so leave `error` alone
                if (action.meta.aborted) return;

                // payload comes from rejectWithValue; error.message covers unexpected throws
                state.error = action.payload ?? action.error.message ?? "Failed to fetch users";
            });
    },
});

export const { setUsers, addUser, removeUser, selectUser, toggleSidebar } = dashboardSlice.actions;

export default dashboardSlice.reducer;
