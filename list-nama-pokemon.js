
const dua = async () => {
  fetch("https://pokeapi.co/api/v2/pokemon/")
    .then((data) => data.json())
    // .then((Placeholder) => Placeholder.results)
    .then((coba) => {
      coba.results.map((data) => console.log(data.name))
    })
}

dua()
