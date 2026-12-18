import { Link, useParams } from "react-router";
import { Typography } from "@material-tailwind/react";

// TEMPORARY: demonstrates a dynamic route segment.
export default function UserDetailPage() {
  const { userId } = useParams<{ userId: string }>();

  return (
    <section className="flex flex-col gap-2">
      <Typography type="h3">User #{userId}</Typography>
      <Link to="/dashboard/users" className="text-blue-600">← Back to users</Link>
    </section>
  );
}
