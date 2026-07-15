import { memo, useContext, useMemo } from "react"
import { TasksContext } from "../context/TasksContext"

const ToDoInfo = () => {
    const {
        tasks,
        deleteAllTasks
    } = useContext(TasksContext)

    const totalTasks = tasks.length
    const hasTasks = totalTasks > 0
    const completedTasks = useMemo(
            () => {
                return tasks.filter(({ isDone }) => isDone).length
            }, [tasks]
        )

    return (
        <div className="todo__info">
            <div className="todo__total-tasks">Done {completedTasks} from {totalTasks} tasks</div>
            {hasTasks && 
                <button 
                    className="todo__delete-all-button" 
                    type="button"
                    onClick={deleteAllTasks}
                >
                    Delete all
                </button>
            }
        </div>
    )
}

export default memo(ToDoInfo)