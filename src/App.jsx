import Router from "./Router"
import TaskPage from "./pages/TaskPage"
import TasksPage from "./pages/TasksPage"

const App = () => {
  const routs = {
    '/': TasksPage,
    '/tasks/:id': TaskPage,
    '*': () => <div>404 page not found</div>
  }

  return <Router routs={routs}/>
}

export default App
