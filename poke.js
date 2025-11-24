console.log('Script loaded')
async function poker() {
    console.log('Function running')
    const list = document.getElementById('pokelist')
    const api = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10")

    const data = await api.json()


    data.results.forEach(async element => {
        const api2 = await fetch(element.url)
        const newdata = await api2.json()


        console.log(element)
        list.innerHTML += `<div class='card'>
        <h2>${element.name}</h2>
        <p>${newdata.abilities[0].ability.name}</p> 
        </div>`
    });
}
poker();