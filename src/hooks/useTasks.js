import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import useTasksLocalStorage from "./useTasksLocalStorage";

const useTasks = () => {
    const {
        saveTasks,
        savedTasks
    } = useTasksLocalStorage()
    const [tasks, setTasks] = useState(savedTasks ?? [
        {title:'Купить печеньки', id:'task-1', isDone:false},
        {title:'Купить молоко', id:'task-2', isDone:true}
    ])
    
    const [newTaskTitle, setNewTaskTitle] = useState("")
    const [searchQuery, setSearchQuery] = useState("")
    
    const newTaskInputRef = useRef(null)

    const deleteAllTasks = useCallback(() => {
        const isConfirmed = confirm("Are you sure that you want to delete all tasks?")

        if (isConfirmed) {
            setTasks([])
        }
    }, [])

    const deleteTask = useCallback((taskId) => {
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        )
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId, isDone) => {
        setTasks(
            tasks.map((task) => {
                    if (task.id == taskId) return { ...task, isDone}
                    return task
                })
        )
    }, [tasks])

    const addTask = useCallback(
        (title) => {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString(),
                title,
                isDone: false
            }

            setTasks((prevTasks) => [...prevTasks, newTask])
            setNewTaskTitle("")
            setSearchQuery("")
            newTaskInputRef.current.focus()
        }, []
    )
    
    useEffect(
        () => {
            saveTasks(tasks)
        },
        [tasks]
    )

    useEffect(
        () => {
            newTaskInputRef.current.focus()
        },
        []
    )

    const filteredTasks = useMemo(
        () => {
            const clearSearchQuery = searchQuery.trim().toLowerCase()
            
            return clearSearchQuery.length > 0 
                ? tasks.filter(({ title }) => title.toLowerCase().includes(clearSearchQuery))
                : null
        }, [searchQuery, tasks]
    )

    return ({
        tasks,
        filteredTasks,
        searchQuery,
        newTaskInputRef,
        newTaskTitle,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,
        setTasks,
        setSearchQuery,
        addTask,
        setNewTaskTitle
    })
}

export default useTasks