import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link, useNavigate } from "react-router";
//import {login} from "../services/authService.ts";
import {login} from '../state/authSlice';

import {
  Card,
  Input,
  Button,
  Typography,
} from "@material-tailwind/react";
import {SigninData, signinSchema} from "../validations/signinSchema";
import {useAppDispatch} from "../../../app/hooks.ts";

 function SigninForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signinSchema),
  })
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const onSubmit = (data: SigninData) => {
    dispatch( login(data.email) )
      console.log(data)
    navigate("/dashboard", { state: { registered: true, email: data.email } });
  }


  return (
     <Card className="border-0 bg-transparent shadow-none pt-40">
      <Typography type="h4">
        Sign in
      </Typography>
      <form  onSubmit={handleSubmit(onSubmit)}
          className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
        <div className="mb-1 flex flex-col gap-6">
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
        <Button type={'submit'} className="mt-6" isFullWidth>
          Signin
        </Button>
        <Typography className="mt-4 text-center font-normal text-gray-700">
          Don't have an account?{" "}
          <Link to={'/signup'} className="font-medium text-gray-900">
            Sign Up
          </Link>
        </Typography>
      </form>
    </Card>
  );
}

export default SigninForm