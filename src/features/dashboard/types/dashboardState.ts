import type { User } from "./userType";

export interface DashboardState {
    users: User[];
    selectedUserId: number | null;
    sidebarOpen: boolean;
    loading: boolean;
    error: string | null;
}
