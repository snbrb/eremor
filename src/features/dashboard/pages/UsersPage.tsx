import { useSearchParams , useLoaderData} from "react-router";
import { Typography } from "@material-tailwind/react";
import usersLoader from "../loaders/usersLoader.ts";
import  type {User} from "../types/userType.ts";
import UserList from "../components/UserList.tsx";

export default function UsersPage() {

    // state
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const users = useLoaderData<typeof usersLoader>();


  // handle input change
  const handleChange = (value: string) => {
    // Drop the param when empty to keep the URL clean; replace avoids a history entry per keystroke.
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  // filter user data on search
  const filteredUser: User[] = users.filter((u: User) =>
    u.name.toLowerCase().includes(query.trim().toLowerCase()),
  );


  // component
  return (
    <section className="flex flex-col gap-3">
      <Typography type="h3">Users</Typography>
      <input
        type="search"
        aria-label="Search users"
        placeholder="Search users..."
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        className="w-64 rounded border border-gray-300 px-3 py-2"
      />
      <UserList users={filteredUser} query={query} />
    </section>
  );
}
