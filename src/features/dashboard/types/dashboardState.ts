import type { User } from "./userType";

export interface DashboardState {
    users: User[];
    selectedUserId: number | null;
    sidebarOpen: boolean;
    loading: boolean;
    error: string | null;
    currentRequestId: string | null;   // requestId of the fetchUsers call whose result we still want
}
