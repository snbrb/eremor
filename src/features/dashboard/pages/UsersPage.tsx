import { Link, useSearchParams } from "react-router";
import { Typography } from "@material-tailwind/react";

// TEMPORARY: hard-coded data until a backend exists.
const USERS = [
  { id: "1", name: "Frodo Baggins" },
  { id: "2", name: "Samwise Gamgee" },
  { id: "3", name: "Gandalf the Grey" },
  { id: "4", name: "Thorin Oakenshield" },
];

export default function UsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const handleChange = (value: string) => {
    // Drop the param when empty to keep the URL clean; replace avoids a history entry per keystroke.
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  const filtered = USERS.filter((u) =>
    u.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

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
      <ul className="flex flex-col gap-1">
        {filtered.map((u) => (
          <li key={u.id}>
            <Link to={`/dashboard/users/${u.id}`} className="text-blue-600">
              {u.name}
            </Link>
          </li>
        ))}
        {filtered.length === 0 && <li>No users match "{query}".</li>}
      </ul>
    </section>
  );
}
