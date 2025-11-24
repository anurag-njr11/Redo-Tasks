const output = document.getElementById("output")

async function runTask(...specie) {
    output.textContent = ""
    console.log(specie)
    const api = await fetch("https://rickandmortyapi.com/api/character")
    const data = await api.json()
    const characters = data.results
    const FilterList = characters.filter(({ species }) => specie.includes(species))
    const Five = FilterList.slice(0, 5)
    const count = FilterList.reduce((acc) => acc + 1, 0)
    Five.map(({ name, species, status, gender }) => output.textContent += `\nName:${name}-(${species},${status},${gender})\n`)
    output.textContent += `\nTotal Count:${count}`

}


