import { useEffect, useState } from "react"
import tasksAPI from "@/shared/api/tasks"

const TaskPage = (props) => {
    const {params} = props
    const id = params.id

    const [isLoading, setIsLoading] = useState(true)
    const [task, setTask] = useState(null)
    const [hasError, setHasError] = useState(false)
    
    useEffect(() => {
        tasksAPI.getById(id)
            .then((TaskData) => {
                setTask(TaskData)
                setHasError(false)
            })
            .catch(() => setHasError(true))
            .finally(() => setIsLoading(false))
    }, [])

    if (isLoading) {
        return <h1>loading...</h1>
    }

    if (hasError) {
        return <h1>Page not found</h1>
    }

    return (
        <div>
            <h1>{task.title}</h1>
            <p>{task.isDone ? 'The task is done' : 'The task is not done yet'}</p>
        </div>
    )
}

export default TaskPage