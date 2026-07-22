import { createContext, useMemo } from "react";
import useTasks from "./useTasks";
import useIncompleteTaskScroll from "./useIncompleteTaskScroll";

export const TasksContext = createContext({})

export const TasksProvider = (props) => {
    const { children } = props

    const {
        tasks,
        filteredTasks,
        searchQuery,
        newTaskInputRef,
        newTaskTitle,
        disappearingTaskId,
        appearingTaskId,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,
        setSearchQuery,
        addTask,
        setNewTaskTitle,
    } = useTasks()

    const {
        firstIncompleteTaskId,
        firstIncompleteTaskRef,
    } = useIncompleteTaskScroll(tasks)

    const value = useMemo(
        () => ({
            tasks,
            filteredTasks,
            searchQuery,
            newTaskInputRef,
            newTaskTitle,
            disappearingTaskId,
            appearingTaskId,
            deleteTask,
            deleteAllTasks,
            toggleTaskComplete,
            setSearchQuery,
            addTask,
            setNewTaskTitle,
            firstIncompleteTaskId,
            firstIncompleteTaskRef,
        }), [
            tasks,
            filteredTasks,
            searchQuery,
            newTaskInputRef,
            newTaskTitle,
            disappearingTaskId,
            appearingTaskId,
            deleteTask,
            deleteAllTasks,
            toggleTaskComplete,
            setSearchQuery,
            addTask,
            setNewTaskTitle,
            firstIncompleteTaskId,
            firstIncompleteTaskRef,
        ]
    )

    return (
        <TasksContext.Provider value={value}>
          {children}  
        </TasksContext.Provider>
    )

}