import { describe, it, expect, beforeEach } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer, {
    setUsers,
    addUser,
    selectUser,
    toggleSidebar,
} from "../../../../src/features/dashboard/state/dashboardSlice";
import {
    selectSelectedUser,
    selectSortedUsers,
    selectUserCount,
} from "../../../../src/features/dashboard/state/dashboardSelector";

function makeStore() {
    const store = configureStore({ reducer: { dashboard: dashboardReducer } });
    store.dispatch(setUsers([
        { id: 1, name: "Sarah" },
        { id: 2, name: "jon" },
        { id: 3, name: "Gandalf" },
    ]));
    return store;
}

describe("dashboard selectors", () => {

    // selectors are module-level singletons, so reset their cache and counters per test
    beforeEach(() => {
        for (const selector of [selectSelectedUser, selectSortedUsers, selectUserCount]) {
            selector.clearCache();
            selector.resetRecomputations();
        }
    });

    it("selectUserCount returns the number of users", () => {
        const store = makeStore();

        expect(selectUserCount(store.getState().dashboard)).toBe(3);

        store.dispatch(addUser({ id: 4, name: "Thorin" }));
        expect(selectUserCount(store.getState().dashboard)).toBe(4);
    });

    it("selectSortedUsers sorts alphabetically without mutating state", () => {
        const store = makeStore();
        const state = store.getState().dashboard;

        const sorted = selectSortedUsers(state);

        expect(sorted.map(u => u.name)).toEqual(["Gandalf", "jon", "Sarah"]);
        // original order in the store is untouched
        expect(state.users.map(u => u.name)).toEqual(["Sarah", "jon", "Gandalf"]);
        expect(sorted).not.toBe(state.users);
    });

    it("selectSortedUsers is memoised: same result and one computation until users change", () => {
        const store = makeStore();

        const first = selectSortedUsers(store.getState().dashboard);
        const second = selectSortedUsers(store.getState().dashboard);
        expect(second).toBe(first);
        expect(selectSortedUsers.recomputations()).toBe(1);

        store.dispatch(addUser({ id: 4, name: "Thorin" }));
        selectSortedUsers(store.getState().dashboard);
        expect(selectSortedUsers.recomputations()).toBe(2);
    });

    it("selectSelectedUser does not recompute after toggleSidebar", () => {
        const store = makeStore();
        store.dispatch(selectUser(2));

        const before = selectSelectedUser(store.getState().dashboard);
        expect(before?.name).toBe("jon");
        expect(selectSelectedUser.recomputations()).toBe(1);

        // dashboard state gets a new object, but users and selectedUserId are unchanged
        const stateBefore = store.getState().dashboard;
        store.dispatch(toggleSidebar());
        expect(store.getState().dashboard).not.toBe(stateBefore);

        const after = selectSelectedUser(store.getState().dashboard);
        expect(after).toBe(before);
        expect(selectSelectedUser.recomputations()).toBe(1);

        // changing the selection does recompute
        store.dispatch(selectUser(3));
        expect(selectSelectedUser(store.getState().dashboard)?.name).toBe("Gandalf");
        expect(selectSelectedUser.recomputations()).toBe(2);
    });
});
