import { createContext, useState, useEffect, useRef, useCallback, useMemo } from "react";
import useTasks from "../hooks/useTasks";
import useIncompleteTaskScroll from "../hooks/useIncompleteTaskScroll";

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
        setTasks,
        setSearchQuery,
        addTask,
        setNewTaskTitle,
    } = useTasks()

    const {
        firstIncompleteTaskId,
        firstIncompleteTaskRef,
    } = useIncompleteTaskScroll(tasks)

    return (
        <TasksContext.Provider
            value={{
                tasks,
                filteredTasks,
                firstIncompleteTaskId,
                firstIncompleteTaskRef,
                searchQuery,
                newTaskInputRef,
                newTaskTitle,
                disappearingTaskId,
                appearingTaskId,
                deleteTask,
                deleteAllTasks,
                toggleTaskComplete,
                setTasks,
                setSearchQuery,
                addTask,
                setNewTaskTitle,
            }}
        >
          {children}  
        </TasksContext.Provider>
    )

}