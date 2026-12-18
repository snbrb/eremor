import type { DashboardState } from "../types/dashboardState";
import {createSelector} from "@reduxjs/toolkit";

export const selectUsers = (state: DashboardState) => state.users;
export const selectSelectedUserId = (state: DashboardState) => state.selectedUserId;
export const selectSidebarOpen = (state: DashboardState) => state.sidebarOpen;
export const selectLoading = (state: DashboardState) => state.loading;
export const selectError = (state: DashboardState) => state.error;


export const selectSelectedUser = createSelector(
    [selectUsers, selectSelectedUserId],
    (users, selectedUserId) =>  users.find(user => user.id === selectedUserId) ?? null
)

export const selectUserCount = createSelector(
    [selectUsers],
    (users) => users.length
)

// copy before sorting: state is frozen, so sorting it in place would throw
export const selectSortedUsers = createSelector(
    [selectUsers],
    (users) => [...users].sort((a, b) => a.name.localeCompare(b.name))
)
