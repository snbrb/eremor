import { createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../types/userType";
import { getUsers } from "../services/userService";

// Dispatching fetchUsers() produces three actions:
//   dashboard/fetchUsers/pending    - as soon as it is dispatched
//   dashboard/fetchUsers/fulfilled  - payload is the returned User[]
//   dashboard/fetchUsers/rejected   - payload is the rejectWithValue() string
export const fetchUsers = createAsyncThunk<
    User[],                      // returned on success
    { simulateError?: boolean } | void,   // optional argument, only used to test failures
    { rejectValue: string }      // type of the rejected payload
>(
    "dashboard/fetchUsers",
    async (arg, { rejectWithValue }) => {
        try {
            // artificial delay so the loading state is visible
            await new Promise(resolve => setTimeout(resolve, 1500));

            // TEMPORARY: lets us exercise the rejected path
            if (arg && arg.simulateError) {
                throw new Error("Simulated network error");
            }

            return getUsers();
        } catch (error) {
            return rejectWithValue(
                error instanceof Error ? error.message : "Failed to fetch users"
            );
        }
    }
);
