import type {User} from "../types/userType.ts";
import { Link } from "react-router";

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
                <li key={u.id}>
                    <Link to={`/dashboard/users/${u.id}`} className="text-blue-600">
                        {u.name}
                    </Link>
                </li>
            ))}
        </ul>
    )
}

export default UserList;