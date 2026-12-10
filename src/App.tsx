import { UserRegistrationForm } from './features/components/UserRegistrationForm'
import './App.css'

function App() {
  return (
    <div className={'flex flex-col gap-2 col-auto w-100 '}>
      <section className="flex flex-col items-center justify-center gap-2">
      <h1 className={"p-10"}>Welcome to React Testing</h1>
        <div className={"flex w-400"}>
      <UserRegistrationForm />
        </div>
      </section>
    </div>
  )
}
export default App
