import type { DashboardState } from "../types/dashboardState";

export const selectUsers = (state: DashboardState) => state.users;
export const selectSelectedUserId = (state: DashboardState) => state.selectedUserId;
export const selectSidebarOpen = (state: DashboardState) => state.sidebarOpen;

export const selectSelectedUser = (state: DashboardState) =>
    state.users.find(user => user.id === state.selectedUserId) ?? null;
