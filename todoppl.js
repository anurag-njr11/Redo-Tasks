const output = document.getElementById("output")

async function runTask(...specie) {
    const [users, todos] = await Promise.all([
        fetch("https://jsonplaceholder.typicode.com/users"),
        fetch("https://jsonplaceholder.typicode.com/todos")
    ])
    const userData = await users.json()
    const todoData = await todos.json()
    const workingUsers = userData.map((user) => {
        const works_done = todoData.filter((work) => user.id == work.userId)
        return { ...user, works: [...works_done] }

    })
    const userWithCounter = workingUsers.map((user) => {
        return { ...user, counter: user.works.length }
    })
    const actualWorker = userWithCounter.filter((user) => user.counter > 0)
    output.textContent = actualWorker.map((user) => `
    ${user.name}-${user.counter} completed Tasks
    `).join("\n")


}

