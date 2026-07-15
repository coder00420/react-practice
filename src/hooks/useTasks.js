import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import tasksAPI from "../API/tasksAPI";

const useTasks = () => {
    const [tasks, setTasks] = useState([])
    
    const [newTaskTitle, setNewTaskTitle] = useState("")
    const [searchQuery, setSearchQuery] = useState("")
    
    const newTaskInputRef = useRef(null)

    const deleteAllTasks = useCallback(() => {
        const isConfirmed = confirm("Are you sure that you want to delete all tasks?")

        if (isConfirmed) {
            tasksAPI.deleteAll(tasks).then(() => setTasks([]))
        }
    }, [tasks])

    const deleteTask = useCallback((taskId) => {
        tasksAPI.delete(taskId)
            .then(() => {
                setTasks(
                    tasks.filter((task) => task.id !== taskId)
                )
            })
    }, [tasks])

    const toggleTaskComplete = useCallback((taskId, isDone) => {
        tasksAPI.toggleComplete(taskId, isDone)
            .then(setTasks(
                tasks.map((task) => {
                    if (task.id == taskId) return { ...task, isDone}
                    return task
                })
            ))
    }, [tasks])

    const addTask = useCallback(
        (title) => {
            const newTask = {
                title,
                isDone: false
            }

            tasksAPI.add(newTask)
                .then((addedTask) => {
                    setTasks((prevTasks) => [...prevTasks, addedTask])
                    setNewTaskTitle("")
                    setSearchQuery("")
                    newTaskInputRef.current.focus()
                })
        }, []
    )

    useEffect(
        () => {
            newTaskInputRef.current.focus()

            fetch("http://localhost:3001/tasks")
                .then((response) => response.json())
                .then(setTasks)
            console.log(1111111111111)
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