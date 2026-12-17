import {createAsyncThunk, Dispatch} from "@reduxjs/toolkit";
import type { User } from "../types/userType";
import { getUsers } from "../services/userService";
import {RootState} from "../../../app/store.ts";
import {selectUser} from "./dashboardSlice.ts";
import {delay} from "../../../shared/utilities/delay.ts";
;

// Dispatching fetchUsers() produces three actions:
//   dashboard/fetchUsers/pending    - as soon as it is dispatched
//   dashboard/fetchUsers/fulfilled  - payload is the returned User[]
//   dashboard/fetchUsers/rejected   - payload is the rejectWithValue() string
export const fetchUsers = createAsyncThunk<
    User[],                      // returned on success
    { simulateError?: boolean } | void,   // optional argument, only used to test failures
    { rejectValue: string, state: RootState, requestId: string, dispatch: Dispatch }

>(
    "dashboard/fetchUsers",
    async (arg, { rejectWithValue, getState, requestId, dispatch, signal }) => {
        try {

            console.log(`request id is ${requestId}`);
            // artificial delay so the loading state is visible
            // signal aborts when the caller runs promise.abort(); the delay then rejects immediately
            await delay(1500, signal);

            dispatch(selectUser(null))


            const state = getState();
            if(!state.auth.isAuthenticated) {
                return rejectWithValue("Not Authenticated");
            }


            // TEMPORARY: lets us exercise the rejected path
            if (arg && arg.simulateError) {
                throw new Error("Simulated network error");
            }

            return getUsers();
        } catch (error) {
            // a cancellation is not a failure: rethrow so RTK records it as meta.aborted
            if (signal.aborted) throw error;

            console.log('exception ')
            return rejectWithValue(
                error instanceof Error ? error.message : "Failed to fetch users"
            );
        }
    },
    {
        // runs before the thunk: returning false cancels it, so no pending/fulfilled/rejected
        // actions are dispatched and no request starts
        condition: (_arg, { getState }) => {
            const alreadyLoading = getState().dashboard.loading;
            // TEMPORARY: a canceled thunk dispatches nothing, so log it to see it happen
            if (alreadyLoading) console.log("fetchUsers skipped by condition(): already loading");
            return !alreadyLoading;
        },
    }
);
