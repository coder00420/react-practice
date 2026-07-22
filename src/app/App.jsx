import Router from "./routing"
import TaskPage from "@/pages/TaskPage"
import TasksPage from "@/pages/TasksPage"
import "./styles"

const App = () => {
  const routs = {
    '/': TasksPage,
    '/tasks/:id': TaskPage,
    '*': () => <div>404 page not found</div>
  }

  return <Router routs={routs}/>
}

export default App
