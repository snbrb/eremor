import { Typography } from "@material-tailwind/react";
import UserRegistrationForm from "../components/UserRegistrationForm";

export default function RegistrationPage() {
  return (
    <section className="flex flex-col items-center justify-center gap-2">
      <img
        src="/erebor.png"
        alt="erebor-image"
        className="h-36 w-50 object-cover object-center"
      />
      <Typography type="h1">Erebor — User Registration</Typography>
      <div className="flex pt-10">
        <UserRegistrationForm />
      </div>
    </section>
  );
}
