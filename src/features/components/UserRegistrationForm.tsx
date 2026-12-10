import {
  Card,
  Input,
  Checkbox,
  Button,
  Typography,
} from "@material-tailwind/react";

export function UserRegistrationForm() {
  return (
     <Card className="border-0 bg-transparent shadow-none">
      <Typography type="h4">
        User Registration Form
      </Typography>
      <Typography className="mt-1 font-normal text-gray-700">
        Nice to meet you! Enter your details to register.
      </Typography>
      <form className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96">
        <div className="mb-1 flex flex-col gap-6">
          <Typography type="h6" className="-mb-3">
            Your Full Name
          </Typography>
          <Input
            size="lg"
            placeholder=""
          />
          <Typography type="h6" className="-mb-3">
            Your Email
          </Typography>
          <Input
            size="lg"
            placeholder="name@mail.com"
          />
          <Typography type="h6" className="-mb-3">
            Password
          </Typography>
          <Input
            type="password"
            size="lg"
            placeholder="********"
          />
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Checkbox id="terms">
            <Checkbox.Indicator />
          </Checkbox>
          <Typography
            as="label"
            htmlFor="terms"
            type="small"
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
        <Button className="mt-6" isFullWidth>
          sign up
        </Button>
        <Typography className="mt-4 text-center font-normal text-gray-700">
          Already have an account?{" "}
          <a href="#" className="font-medium text-gray-900">
            Sign In
          </a>
        </Typography>
      </form>
    </Card>
  );
}