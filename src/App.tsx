import UserRegistrationForm from './features/components/UserRegistrationForm'
import './App.css'
import {Typography} from "@material-tailwind/react";

function App() {
  return (
    <div className={'flex flex-col gap-2 col-auto w-100 '}>
      <section className="flex flex-col items-center justify-center gap-2">
          <img
              src="/erebor.png"
              alt="erebor-image"
              className="h-36 w-50 object-cover object-center"
          />
          <Typography type="h1">Erebor — User Registration</Typography>
        <div className={"flex w-400 pt-40"}>
      <UserRegistrationForm />
        </div>
      </section>
    </div>
  )
}
export default App
