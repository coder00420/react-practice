const url = "http://localhost:3001/tasks"
const headers = {'Content-Type': 'application/json'}

const serverAPI = {
    getAll: () => {
        return fetch(url).then((response) => response.json())
    },

    getById: (id) => {
        return fetch(`${url}/${id}`).then((response) => {
            if (!response.ok) {
                return new Promise((resolve, reject) => reject(new Error('Page not found')))
            }

            return response.json()
        })
    },

    add: (newTask) => {
        return fetch(url, {
            method: "POST",
            headers,
            body: JSON.stringify(newTask)
        }).then((response) => response.json())
    },

    delete: (taskId) => {
        return fetch(`${url}/${taskId}`, {
            method: "DELETE"
        })
    },

    deleteAll: (tasks) => {
        return Promise.all(
            tasks.map(({ id }) => {
                serverAPI.delete(id)
            })
        )
    },

    toggleComplete: (id, isDone) => {
        return fetch(`${url}/${id}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify({ isDone })
        })
    },
}

export default serverAPI