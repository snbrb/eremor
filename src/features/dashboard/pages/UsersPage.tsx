import { useEffect, useEffectEvent, useState } from "react";
import { Form, useActionData, useSearchParams, useLoaderData } from "react-router";
import usersAction from "../actions/usersAction.ts";
import { Typography } from "@material-tailwind/react";
import usersLoader from "../loaders/usersLoader.ts";
import  type {User} from "../types/userType.ts";
import UserList from "../components/UserList.tsx";
import useDebounce from "../../../shared/hooks/useDebounce.ts";

export default function UsersPage() {

    // state
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const users = useLoaderData<typeof usersLoader>();
  const actionData = useActionData<typeof usersAction>();


  // local state keeps typing instant; the URL follows once typing pauses
  const [search, setSearch] = useState(query);
  const debouncedSearch = useDebounce(search, 300);

  // the URL changed from outside (back/forward, nav link): reset the input to match
  const [previousQuery, setPreviousQuery] = useState(query);
  if (query !== previousQuery) {
    setPreviousQuery(query);
    if (query !== debouncedSearch) setSearch(query);
  }

  // effect event: reads the latest query without making the effect re-run when the URL changes
  const updateUrl = useEffectEvent((value: string) => {
    if (value === query) return;
    // Drop the param when empty to keep the URL clean; replace avoids extra history entries.
    setSearchParams(value ? { q: value } : {}, { replace: true });
  });

  useEffect(() => {
    updateUrl(debouncedSearch);
  }, [debouncedSearch]);

  // filter user data on search
  const filteredUser: User[] = users.filter((u: User) =>
    u.name.toLowerCase().includes(query.trim().toLowerCase()),
  );


  // component
  return (
    <section className="flex flex-col gap-3">
      <Typography type="h3">Users</Typography>
      <Form method="post" className="flex gap-2">
        <input type="hidden" name="intent" value="create" />
        <input
          name="name"
          aria-label="User name"
          placeholder="Enter user name"
          className="w-64 rounded border border-gray-300 px-3 py-2"
        />
        <button type="submit" className="rounded border border-gray-300 px-3 py-2">
          Add user
        </button>
      </Form>
      {actionData?.success && <p role="status">User created successfully</p>}
      {actionData?.error && <p role="alert">{actionData.error}</p>}
      <input
        type="search"
        aria-label="Search users"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-64 rounded border border-gray-300 px-3 py-2"
      />
      <UserList users={filteredUser} query={query} />
    </section>
  );
}
