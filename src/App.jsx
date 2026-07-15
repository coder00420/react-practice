import { TasksProvider } from "./context/TasksContext"
import ToDo from "./components/ToDo"

const App = () => {
  return (
    <TasksProvider>
      <ToDo />
    </TasksProvider>
  )
}

export default App
