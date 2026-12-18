import { useLocation } from "react-router";
import { Typography } from "@material-tailwind/react";
import SigninForm from "../components/SigninForm.tsx";

type SigninLocationState = { registered?: boolean; email?: string } | null;

export default function SigninPage() {
  const location = useLocation();
  const state = location.state as SigninLocationState;

  return (
    <section className="flex flex-col items-center gap-2">
      <Typography type="h1">Login</Typography>
      {state?.registered && (
        <p role="status" className="text-green-700">
          Registration successful{state.email ? ` for ${state.email}` : ""}. Please log in.
        </p>
      )}
      <SigninForm />
    </section>
  );
}
