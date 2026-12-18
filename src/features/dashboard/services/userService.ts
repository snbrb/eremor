import type { User } from "../types/userType";

const users: User[] = [
    { id: 1, name: "Sarah" },
    { id: 2, name: "Jon" },
    { id: 3, name: "Gandalf" },
    { id: 4, name: "Thorin" },
];

export function getUsers() :User[] {
    return [...users];
}

export function createUser(name: string): User {
    const user = {
        id: Math.max(0, ...users.map(u => u.id)) + 1,
        name,
    };

    users.push(user);

    return user;
}

export function deleteUser(id: number): boolean {
    const index = users.findIndex(user => user.id === id);

    if (index === -1) return false;

    users.splice(index, 1);

    return true;
}
