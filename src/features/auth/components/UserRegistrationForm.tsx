import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate } from "react-router";


import {
  Card,
  Input,
  Checkbox,
  Button,
  Typography,
} from "@material-tailwind/react";
import {RegistrationData, registrationSchema} from "../validations/registrationSchema";

 function UserRegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registrationSchema),
  })
  const navigate = useNavigate();

  const onSubmit = (data: RegistrationData) => {
    // TODO: call the registration API once the backend exists
    navigate("/login", { state: { registered: true, email: data.email } });
  }


  return (
     <Card className="border-0 bg-transparent shadow-none">
      <Typography type="h4">
        User Registration Form
      </Typography>
      <Typography className="mt-1 font-normal text-gray-700">
        Nice to meet you! Enter your details to register.
      </Typography>
      <form  onSubmit={handleSubmit(onSubmit)}
          className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
        <div className="mb-1 flex flex-col gap-6">
          <Typography    as="label" type="h6" htmlFor="fullName" className="-mb-3">
            Your Full Name
          </Typography>
          <Input
              id="fullName"
              {...register("fullName")}
            size="lg"
            placeholder=""
          />
          <p>{errors.fullName?.message}</p>

          <Typography    as="label" type="h6" htmlFor="email" className="-mb-3">
            Your Email
          </Typography>
          <Input
              id="email"
              {...register("email")}
            size="lg"
            placeholder="name@mail.com"
          />
          <p>{errors.email?.message}</p>
          <Typography   as="label"  type="h6" className="-mb-3"  htmlFor="password" >
            Password
          </Typography>
          <Input
              id="password"
              {...register("password")}
            type="password"
            size="lg"
            placeholder="********"
          />
          <p>{errors.password?.message}</p>

        </div>
        <div className="mt-4 flex items-center gap-2">
          <Checkbox
              {...register("terms")}
              id="terms">
            <Checkbox.Indicator />
          </Checkbox>
          <Typography
            as="label"
            type="small"
            htmlFor="terms"
            className="flex items-center font-normal text-gray-700"
          >
            I agree the
            <a
              href="#"
              className="font-medium transition-colors hover:text-gray-900"
            >
              &nbsp;Terms and Conditions
            </a>
          </Typography>

        </div>
        <p>
          {errors.terms?.message}
        </p>
        <Button type={'submit'} className="mt-6" isFullWidth>
          Signup
        </Button>
        <Typography className="mt-4 text-center font-normal text-gray-700">
          Already have an account?{" "}

          <Link to={'/login'} className="font-medium text-gray-900">
            Sign In
          </Link>
        </Typography>
      </form>
    </Card>
  );
}

export default UserRegistrationForm