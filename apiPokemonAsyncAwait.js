async function getData(){
  try{
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20')

    if(!response.ok){
      throw new Error("Error: ", response.status)
    }

    const data = await response.json();
    const pokemonList = data.results;

    const promises = pokemonList.map(pokemon => fetch(pokemon.url).then(res => res.json()))

    const fullData = await Promise.all(promises)
    // console.log(fullData)

    // 1. Lista todos los Pokémon tipo “fire”
    // fullData.forEach(pokemon => {
    //   pokemon.types.forEach(t =>{
    //     // console.log(t.type.name)
    //     if(t.type.name === 'fire'){
    //       console.log(`${pokemon.name} is a fire pokemon`)
    //     }
        
        
    //   })
    //   })
  



    // 2. ¿Existe algún Pokémon de tipo “dragon”?
    // Usá .some() para verificar si hay algún Pokémon con tipo 'dragon'.
    // const dragon = fullData.some(poke => poke.type === "fire")
    // console.log(dragon)
    // const typesOfPoke = fullData.forEach(poke => {
    //   poke.types.forEach(t =>{
    //     console.log(t.type.name)
    //   })
    // })

    // const typesOfPokeV2 = fullData.some(poke => poke.types.some(t => t.type.name === "grass"))
    // console.log(typesOfPokeV2)



    // 3. Lista de tipos y cuántos Pokémon hay por tipo
    // Creá un objeto donde cada key sea un tipo (fire, grass, etc.) y el valor sea un array con los nombres de los Pokémon de ese tipo.
    // const tipo = {}
    
    // fullData.forEach(poke =>{
    //   //  console.log(poke.base_experience)
    //   poke.types.forEach(t =>{
    //     // console.log(t.type.name)
    //     const typeOfPower = t.type.name;
    //     if(!tipo[typeOfPower]){
    //       tipo[typeOfPower] = []
    //     }
    //     tipo[typeOfPower].push(poke.name)
    //   })
      
    // })
    // console.log(tipo)

    // 4. Primer Pokémon listado por cada tipo
    // Mostrá solo el primer Pokémon que aparece para cada tipo.

    // const tipo = {}
    
    // fullData.forEach(poke =>{
    //   //  console.log(poke.base_experience)
    //   poke.types.forEach(t =>{
    //     // console.log(t.type.name)
    //     const typeOfPower = t.type.name;
    //     if(!tipo[typeOfPower]){
    //       tipo[typeOfPower] = []
    //     }
    //     if(tipo[typeOfPower] <= 0){
    //       tipo[typeOfPower].push(poke.name)
    //     }
    //   })
      
    // })
    // console.log(tipo)


    // 5. Pokémon con más de 1 tipo
    // Filtrá los que tengan más de un tipo (types.length > 1).
    // const moreThan = fullData.filter(poke => {
    //   if(poke.types.length > 1){
    //     console.log(`${poke.name} has more than one`)
    //   }
    // })
      
 

    // 6. Pokémon con más de 100 kg
    // Filtrá los Pokémon cuyo weight sea mayor a 1000 (100kg en hectogramos).
    // const peso = fullData.filter(poke => {
    //   if(poke.weight > 100){
    //     console.log(poke.name, "is fat")
    //   }
    // })
    

    // 7. Top 3 Pokémon más pesados
    // Ordená por weight en orden descendente y mostrálos.
    // const peso = fullData
    // .filter(poke => poke.weight)
    // .sort((a,b) => b.weight - a.weight)
    // .slice(0,3)

    // peso.forEach(poke => console.log(`${poke.name} weighs ${poke.weight}`))
    
    // 8. Promedio de altura de los Pokémon
    // Sumá todos los height y dividí por la cantidad total de Pokémon.
    // const suma = fullData.reduce((acum, curren) =>{
    //   return acum + curren.height
    // }, 0)
    // // console.log(suma)
    // let pokeLista = []
    // const quantityPoke = fullData.forEach(poke => {
    //   pokeLista.push(poke.name);
    // })
    // console.log(`Height dividido por la cantidad total de pokemon es: ${suma / pokeLista.length}`)

    // 9. Pokémon por experiencia base mayor a 100
    // Filtrá los que tengan base_experience > 100.
    // const experiencia = fullData.filter(poke =>  poke.base_experience > 100).map(poke => `${poke.name} has ${poke.base_experience} base exp`)
    // console.log(experiencia)

    // 10. Habilidades de Pikachu
    // Encontrá el Pokémon cuyo name sea 'pikachu' y mostrale las abilities.
    // const weedle = fullData.forEach(poke => {
    //   poke.abilities.forEach(ab => {
    //     // console.log(ab.ability.name)
    //     if(poke.name === "weedle"){
    //       console.log(`The abilities of ${poke.name} are: ${ab.ability.name}` )
    //     }
    //   })
    // })

    // const names = fullData.map(poke => poke.name)
    // console.log(names)

    // 11. Cantidad de Pokémon por habilidad
    // Creá un objeto que agrupe cuántos Pokémon tienen cada habilidad.

    // const obj = {}
    // const pokeability = fullData.forEach(poke => {
    //   poke.abilities.forEach(ab => {
    //     if(!obj[poke.name]){
    //       obj[poke.name] = [];
    //     } 
    //     obj[poke.name].push(ab.ability.name)

         
    //   })
    // })

    // console.log(obj)

    // 12. Regiones de origen únicas
    // Usá location_area_encounters y almacená todos los únicos.
    // const arr = []
    // const locations = fullData.forEach(poke => {
    //   if(!arr.includes(poke.location_area_encounters)){
    //     arr.push(poke.location_area_encounters)
    //   }
    // }) 
    // console.log(arr) 


    // 13. Pokémon por tipo (conteo)
    // Similar al ejercicio 3, pero solo contá cuántos hay por tipo (sin listar nombres).

    

    // const tipo = {}
   
    
    // fullData.forEach(poke =>{
    //   //  console.log(poke.base_experience)
    //   poke.types.forEach(t =>{
    //     // console.log(t.type.name)
    //     const typeOfPower = t.type.name;
    //     if(!tipo[typeOfPower]){
    //       tipo[typeOfPower] = []
    //     }
    //     tipo[typeOfPower].push(poke.name.length)
    //   })
      
    // })
    // for(let type in tipo){
    //   console.log(`${type}: ${tipo[type].length}`)
    // }
    

    // 14. Número total de Pokémon listados
    // Mostrá data.count del primer fetch.
    // let arr = []
    // fullData.forEach(poke => {
    //   arr.push(poke.name)
    // })
    // console.log(`The total quantity is ${arr.length}`)

    // 15. Pokémon ordenados alfabéticamente
    // Ordená los Pokémon por name con .sort() y mostralos en orden.

    // const abc = fullData.sort((a,b) => a.name.localeCompare(b.name)).forEach(poke => console.log(poke.name))
    

  } catch(error){
    console.error(error)
  }
}

getData()


const example = {
  "name": "charizard",
  "base_experience": 240,
  "height": 17,
  "weight": 905,
  "types": [
    {
      "slot": 1,
      "type": {
        "name": "fire",
        "url": "https://pokeapi.co/api/v2/type/10/"
      }
    },
    {
      "slot": 2,
      "type": {
        "name": "flying",
        "url": "https://pokeapi.co/api/v2/type/3/"
      }
    }
  ],
  "abilities": [
    {
      "is_hidden": false,
      "ability": {
        "name": "blaze",
        "url": "https://pokeapi.co/api/v2/ability/66/"
      }
    },
    {
      "is_hidden": true,
      "ability": {
        "name": "solar-power",
        "url": "https://pokeapi.co/api/v2/ability/94/"
      }
    }
  ],
  "location_area_encounters": "https://pokeapi.co/api/v2/pokemon/6/encounters"
}
