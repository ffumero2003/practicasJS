fetch(' https://rickandmortyapi.com/api/character')
  .then(response => {
    if(!response.ok){
      throw new Error(`Error: ${response.status}`)
    }
    return response.json();
  })
  .then(data => {
    
    // // 1. Lista todos los personajes humanos: "Filtra los personajes cuya especie sea 'Human'."
    // data.results.filter(char => {
    //   if(char.species === "Human"){
    //     console.log(char.name)
    //   }
    // });

    // 2. Personajes por género: "Cuenta cuántos personajes son de género 'Male', 'Female', 'Genderless' y 'unknown'."
   
    // let male = []
    // let female = []
    // let unknown = []
    
    // data.results.filter(char => {
   
    //   if(char.gender.toLowerCase() === "male"){
    //     male.push(char.name)
    //   }
    //   if(char.gender.toLowerCase() === "female"){
    //     female.push(char.name)
    //   }
    //   if(char.gender.toLowerCase() === "unknown"){
    //     unknown.push(char.name)
    //   }
      
    // })
    // console.log(unknown)

    // 3. Personajes vivos: "Muestra todos los personajes cuyo estado sea 'Alive'."
    // data.results.filter(char => {
    //    if(char.status.toLowerCase() === "alive"){
    //     console.log(char.name)
    //    }
    // })

    // 4. Personajes ordenados alfabéticamente: "Ordena los personajes por su nombre en orden alfabético."
    // const nameABC = data.results.sort((a,b) => {
    //   return a.name.localeCompare(b.name)
    // }).map(char => char.name)
    // console.log(nameABC)
    
 
    // 5. Episodios en los que aparece Rick Sanchez: "Encuentra todos los episodios donde aparece el personaje llamado 'Rick Sanchez'."
    // const rickEpisodes = data.results.filter(char => {
    //   if(char.name.toLowerCase() === "rick sanchez"){
    //     console.log(char.episode)
    //   }
    // })

    // 6. Lugares de origen únicos: "Crea una lista con todos los lugares de origen (origin.name) únicos de los personajes."
    // const origin = data.results.map(char => {
    //   console.log(`${char.name} is from ${char.origin.name}`)
    // })

    // 7. Cantidad de personajes por especie: "Cuenta cuántos personajes hay por cada especie ('Human', 'Alien', etc.)."
    // let especie = {
    //   human:[],
    //   alien: []
    // }
    // data.results.filter(char => {
    //   if(char.species === "Human"){
    //     especie.human.push(char.name)
    //   }
    //   if(char.species === "Alien"){
    //     especie.alien.push(char.name)
    //   }
    // })
  
    // console.log(especie)

    // 8. Personajes por ubicación actual: "Agrupa los personajes por su location.name."
    // data.results.forEach(char => {
    //   console.log(`${char.name} is from ${char.location.name}`)
    // })

    // 9. Promedio de episodios por personaje: "Calcula cuántos episodios en promedio tiene cada personaje."
    // const averageEpisodes = data.results.map(char => {
    //   let totalEpisodes = char.episode.length;
    //   let totalChar = char.name.length;
    //   var average = totalEpisodes/totalChar;
    //   return `The average episodes of ${char.name} is ${average}`
    // })
    // console.log(averageEpisodes)

    // let episodes = []
    // let characters = []
    // data.results.filter(char => {
      
    //   characters.push(char.name)
    // })
    // data.results.forEach(each =>{
    //   each.episode.forEach(individual =>{
    //     episodes.push(individual)
    //   })
    // })
    // console.log(`The average episodes of all characters are ${episodes.length / characters.length}` )
    // const calc = episodes.length/characters.length


    // 10. Primer personaje de cada especie: "Muestra el primer personaje listado por cada especie."
    // const especie = {

    // }
    // data.results.forEach(char =>{
    //   const species = char.species;
    //   if(!especie[species]){
    //     especie[species] = []
    //   }
    //   if(especie[species] <= 0){
    //     especie[species].push(char.name)
    //   }

    // })
    // console.log(especie)

   // 11. Personajes que aparecen en más de 20 episodios: 
   // "Filtra y muestra los personajes con más de 20 apariciones en episodios."
   

  // data.results.filter(char => {
  //   if(char.episode.length > 20){
  //     console.log(`${char.name} appears in ${char.episode.length}`)
  //   }
  // })

   // 12. Lista de personajes con nombre que empieza con 'B': 
   // "Filtra todos los personajes cuyo nombre empiece por la letra 'B'."
  //  data.results.filter(char =>{
  //   if(char.name[0] === "B"){
  //     console.log(char.name)
  //   }
  //  })

   // 13. ¿Existe algún personaje que sea robot?: 
   // "Verifica si hay personajes cuya especie sea 'Robot'. Usa algún método booleano como some()."
  //  const robot = data.results.some(char => char.species === "Robot")
  //  console.log(robot)

   // 14. Número total de personajes, episodios y locaciones: 
   // "Muestra cuántos personajes, episodios y locaciones hay en total." 
   // (Para esto deberás hacer más de un fetch.)
  //  const personajes = data.results.map(char => char.name)
  //  console.log(`Hay un total de ${personajes.length} personajes`)
  //  let epiCount = 0
  //  const epi = data.results.forEach(each => {
  //   if(each.name.toLowerCase() === "rick sanchez")
  //     epiCount = each.episode.length
  //  })
  //  console.log(`There is a total of ${epiCount} episodes`)
  //  let locCount = []
  //  const locations = data.results.forEach(char => {
  //     if(!locCount.includes(char.location.name)){
  //       locCount.push(char.location.name)
  //     }
  //  })
  //  console.log(`And there is a total of ${locCount.length}`)
   

   // 15. Lista de episodios y cuántos personajes hay en cada uno: 
   // "Para cada episodio, muestra el nombre y el número de personajes que aparecen en él."
  //  let episodeList = {

  //  }
  //  data.results.forEach(character =>{
  //   character.episode.forEach(epi => {
  //     if(!episodeList[epi]){
  //       episodeList[epi] = [];
  //     }
  //     if(!episodeList[epi].includes(character.name)){
  //        episodeList[epi].push(character.name)
  //     } 
  //     // console.log(`Pushing ${character.name} into ${epi}`)
  //   })
  //  })
  //  console.log(episodeList)


   // 16. Agrupa personajes por género y dentro por especie: 
   // "Crea un objeto donde el primer nivel sea el género y el segundo nivel sea la especie."
  //  let genderSpecies = {}
  //  data.results.forEach(char => {
  //   if(!genderSpecies[char.gender]){
  //     genderSpecies[char.gender] = [];
  //   }
  //   if(!genderSpecies[char.gender][char.species]){
  //     genderSpecies[char.gender][char.species] = []
  //   }
  //   genderSpecies[char.gender][char.species].push(char.name)
    
  //  })
  //  console.log(genderSpecies)


   // 17. Lista de personajes cuya ubicación actual y origen son diferentes: 
   // "Filtra personajes cuyo 'origin.name' y 'location.name' no sean iguales."
  //  data.results.filter(char =>{
  //   if(char.location.name !== char.origin.name){
  //     console.log(`${char.name} is in ${char.location.name} but is from ${char.origin.name}`)
  //   }
  //  })


   // 18. Agrupar personajes por origen: 
   // "Crea un objeto con claves de origen ('origin.name') y como valores los nombres de los personajes que vienen de ahí."
  //  let origen = {}
  //  data.results.forEach(char => {
  //   if(!origen[char.origin.name]){
  //     origen[char.origin.name] = []
  //   }
  //   origen[char.origin.name].push(char.name)
  //  })
  //  console.log(origen)

   // 19. Nombre y cantidad de episodios por personaje: 
   // "Crea un nuevo array que contenga nombre y la cantidad de episodios en que aparece cada personaje."
  //  const nombreEpisode =  data.results.map(char => `${char.name} appears ${char.episode.length}`)
  //  console.log(nombreEpisode)

   // 20. Top 3 personajes con más apariciones: 
   // "Muestra los tres personajes que más veces aparecen en episodios."
  //  const top3 = data.results.map(char => `${char.name} appears ${char.episode.length}`).sort((a,b) => a.episode - b.episode).slice(0, 3)
  // console.log(top3)   


  






  

    
  })
  .catch(error => {
    console.log("Error", error)
  })











