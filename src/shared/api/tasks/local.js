const STORAGE_KEY = 'tasks'

const  read = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch (error) {
        return []
    }
}

const write = (tasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

const delay = (ms = 150) => {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

const localAPI = {
    getAll: async () => {
        await delay()

        return read()
    },
    
    getById: async (id) => {
        await delay()
        
        return read()
            .find((task) => task.id === id) ?? new Promise((resolve, reject) => reject(new Error('Page not found')))
    },
    
    add: async (task) => {
        await delay()
        
        const newTask = {
            ...task,
            id: crypto?.randomUUID() ?? Date.now.toString()
        }

        write([...read(), newTask])

        return newTask
    },
    
    delete: async (taskId) => {
        await delay()
        
        const tasks = read()
        const filteredTasks = tasks.filter((task) => task.id !== taskId)

        write(filteredTasks)
    },
    
    deleteAll: async (tasks) => {
        await delay()
        
        write()
    },
    
    toggleComplete: async (id, isDone) => {
        await delay()
        
        const tasks = read()
            .map((task) => task.id === id ? {...task, isDone} : task)

        write(tasks)
    },    
}

export default localAPI