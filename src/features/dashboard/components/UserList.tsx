import type {User} from "../types/userType.ts";
import { Link } from "react-router";
import DeleteUserButton from "./DeleteUserButton.tsx";

// user list component
function UserList({ users, query }: { users: User[], query: string }) {

    //short circuit
    if(users.length === 0 ) {
        return <p>No users match "{query}".</p>
    }


    // return list of user
    return (
        <ul className="flex flex-col gap-1">
            {users.map((u) => (
                <li key={u.id} className="flex items-center gap-3">
                    <Link to={`/dashboard/users/${u.id}`} className="text-blue-600">
                        {u.name}
                    </Link>
                    <DeleteUserButton id={u.id} />
                </li>
            ))}
        </ul>
    )
}

export default UserList;