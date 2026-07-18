import { memo, useContext, useMemo } from "react"
import { TasksContext } from "../../context/TasksContext"

const ToDoInfo = (props) => {
    const {
        styles
    } = props
    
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
        <div className={styles.info}>
            <div className={styles.totalTasks}>Done {completedTasks} from {totalTasks} tasks</div>
            {hasTasks && 
                <button 
                    className={styles.deleteAllButton}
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