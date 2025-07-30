const { json } = require('stream/consumers');


// Fetch para poder traer la data
const fs = require('fs').promises

async function loadData(){
  try{
    // const response = await fetch("paises.json");
    // if(!response.ok) throw new Error("No carga");
    // const data = await response.json();
    const filePath = '/Users/felipefumero/Desktop/Practica JS:REACT  Profe Dav/paises.json';
    const fileContent = await fs.readFile(filePath);
    const data = JSON.parse(fileContent)
    return data;
  } catch(error) {
    console.error(error)
  }
}






loadData().then(jsonData => {
  
  // Países de una Región: "Obtén una lista de todos los países que pertenecen a la región de 'Europe'."
//   jsonData.map(pais => {
//     if(pais.region === 'Europe'){
//       console.log(pais.name.common)
//     }
//   })

//   jsonData.forEach(pais => {
//     if(pais.region === "Europe"){
//       console.log(pais.name.official)
//     }  
//   });

//   jsonData.filter(pais =>{
//     let part = 'europe'
//     part = part[0].toUpperCase() + part.slice(1);
    
//     if(pais.region === part)
//       console.log(pais.name.common)
//   })

//   // Países con Población Mayor a X: "Encuentra todos los países cuya población sea mayor a 100,000,000 habitantes."
  jsonData.filter(pais =>{
    if(pais.population > 100000000){
      console.log(pais.name.common)
    }
  })

// // Países con Capital Específica: "Encuentra el país cuya capital es 'Madrid'."
   const capital = jsonData.find(pais => pais.capital && pais.capital[0] === "Madrid") // pais.capital && pais.capital[0] el index 0 por si acaso la capital esta en un array, cual si estaba
   console.log(capital?.name.common) //capital? para que retorne un undefined si no encuentra nada porque sin el ?, sin encontrar nada retorna un error

// // Países que Hablan un Idioma Específico: "Lista todos los países donde el idioma oficial es 'Spanish'." (Asumiendo que los idiomas están en un objeto donde los valores son los nombres de los idiomas).
  let spanishCountries = [];
  jsonData.forEach(country => {
    if(country.languages.spa){
      spanishCountries.push(country.name.common)
    }
  });
  console.log(spanishCountries)

//   // Países Independientes: "Filtra y muestra solo los países que son considerados 'independent'."
  const independentCountries = jsonData.filter(country => country.independent).map(country => country.name.common);
  console.log(independentCountries)

  // Países sin Fronteras: "Encuentra todos los países que no tienen fronteras terrestres con otros países." (Asumiendo un campo borders que es un array).
  const noBorders = jsonData.filter(country => country.borders.length === 0).map(country => country.name.common)
  console.log(noBorders)

  // // Países de una Subregión: "Obtén todos los países que están en la 'South America' subregión."
  const southAmerica = jsonData.filter(country => country.subregion === "South America").map(country => country.name.official)
  console.log(southAmerica)

  // // Países con Múltiples Monedas: "Lista los nombres de los países que utilizan más de una moneda." (Asumiendo un objeto currencies donde las claves son los códigos de moneda).
  const multipleCoin = jsonData.filter(country => Object.keys(country.currencies).length > 1).map(country => country.name.common)
  console.log(multipleCoin)

  // // Países Cuya Área es Menor a X: "Filtra los países cuya área es menor a 10,000 kilómetros cuadrados."
  const paisesArea = jsonData.filter(country => country.area < 10000).map(country => country.name.common)
  console.log(paisesArea)//none


  // // Existe País con Nombre Específico: "Verifica si existe un país llamado 'Brazil' en el conjunto de datos." (Usar some).
  const brazil = jsonData.some(country => country.name.common === "Brazil")
  console.log(brazil)




//  Nombres de Capitales: "Crea un arreglo con los nombres de todas las capitales de los países." (Asumiendo que capital es un array).

  const arrCapitales = jsonData.map(country => `${country.name.common}: ${country.capital[0]}`)
  console.log(arrCapitales)


// Nombres de Países y sus Regiones: "Genera un arreglo de objetos, donde cada objeto tenga las propiedades nombre (nombre común del país) y region."

  const arrPaisRegion = jsonData.map(country => `${country.name.common}: ${country.region}`)
  console.log(arrPaisRegion)

// Población en Millones: "Transforma el arreglo de países en uno que muestre el nombre del país y su población expresada en millones."

  const poblacionMillones = jsonData.filter(country =>{
    let firstDigit = Number(country.population.toString()[0])
    let secondDigit = Number(country.population.toString()[1])
    if(country.population > 999999){
      if(country.population < 9999999 && country.population >= 2000000){
        let setInMil = `${country.name.common} tiene ${firstDigit} millones`
        console.log(setInMil)
      }
      if(country.population > 9999999){
        var setInHundredMil = `${country.name.common} tiene ${firstDigit}${secondDigit} millones`;
        console.log(setInHundredMil)
      }
    }
  })
  console.log(poblacionMillones)

// Código y Símbolo de Monedas: "Crea un arreglo de objetos con el código de la moneda y su símbolo para cada país." (Considerar el caso de múltiples monedas por país).

  const codigoYSimbolo = jsonData.forEach(country => {
    const simplifier = Object.keys(country.currencies)[0];
    const info = country.currencies[simplifier] 
    const code = info.name;
    const symbol = info.symbol
    console.log(`${country.name.common} uses the ${code} (${symbol})`);

  })

  // console.log(codigoYSimbolo)

// Países con el Sufijo de su Demónimo: "Genera un arreglo que contenga cadenas como 'Canadá (Canadian)', donde 'Canadian' es el demonym femenino o masculino."
  // const demonym = jsonData.filter(country =>{
  //   const keys = Object.keys(country.demonyms)[0];
  //   const info = country.demonyms[keys];
  //   const masculino = info.m;
  //   const femenino = info.f;
  //   if(country.name.common === "Canada"){
  //     console.log(`El masculino de canada es ${masculino} y el femenino es ${femenino}`)
  //   }
  // })
// Población Total del Mundo: "Calcula la población total de todos los países en el JSON."
// const poblacionMundial = jsonData.reduce((acum, current) => {
//   return acum + current.population
// }, 0)
// console.log(poblacionMundial)

// Área Total por Región: "Calcula el área total de tierra para cada región y agrupa los resultados." (El resultado debe ser un objeto { "RegionA": areaA, "RegionB": areaB }).
// let americas = 0;
// let asia = 0;
// let europe = 0;
// let africa = 0;
// let oceania = 0;

// const areaRegion = jsonData.filter(country => {
//   if(country.region === "Americas"){
//     americas += country.area;
//   }
//   if(country.region === "Asia"){
//     asia += country.area;
//   }
//   if(country.region === "Europe"){
//     europe += country.area;
//   }
//   if(country.region === "Africa"){
//     africa += country.area;
//   }
//   if(country.region === "Oceania"){
//     oceania += country.area;
//   }
// })
// console.log(`The area of America is: ${americas}`)
// console.log(`The area of Europe is: ${europe}`)
// console.log(`The area of Africa is: ${africa}`)
// console.log(`The area of Asia is: ${asia}`)
// console.log(`The area of Oceania is: ${oceania}`)

// Número de Países por Región: "Cuenta cuántos países hay en cada región." (Similar al anterior, pero contando países).

// let americas = 0;
// let asia = 0;
// let europe = 0;
// let africa = 0;
// let oceania = 0;

// const areaRegion = jsonData.filter(country => {
//   if(country.region === "Americas"){
//     americas += 1;
//   }
//   if(country.region === "Asia"){
//     asia += 1;
//   }
//   if(country.region === "Europe"){
//     europe += 1;
//   }
//   if(country.region === "Africa"){
//     africa += 1;
//   }
//   if(country.region === "Oceania"){
//     oceania += 1;
//   }
// })
// console.log(`Num of countries in America is: ${americas}`)
// console.log(`Num of countries in Europe is: ${europe}`)
// console.log(`Num of countries in Africa is: ${africa}`)
// console.log(`Num of countries in Asia is: ${asia}`)
// console.log(`Num of countries in Oceania is: ${oceania}`)


// Idioma Más Común: "Determina cuál es el idioma que se habla en la mayor cantidad de países." (Requiere iterar sobre los idiomas de cada país).

// let americas = 0;
// let asia = 0;
// let europe = 0;
// let africa = 0;
// let oceania = 0;

// jsonData.forEach(country => {
//   if (country.region === "Americas") americas++;
//   if (country.region === "Asia") asia++;
//   if (country.region === "Europe") europe++;
//   if (country.region === "Africa") africa++;
//   if (country.region === "Oceania") oceania++;
// });

// const idioma = [
//   { region: "Americas", lista: americas },
//   { region: "Asia", lista: asia },
//   { region: "Europe", lista: europe },
//   { region: "Africa", lista: africa },
//   { region: "Oceania", lista: oceania }
// ];


// idioma.sort((a, b) => a.count - b.count);

// console.log(idioma);


// País con Mayor Población: "Encuentra el país con la mayor población." (Sin usar sort).

// let americas = 0;
// let asia = 0;
// let europe = 0;
// let africa = 0;
// let oceania = 0;

// jsonData.forEach(country => {
//   if (country.region === "Americas") americas += country.population;
//   if (country.region === "Asia") asia += country.population;
//   if (country.region === "Europe") europe += country.population;
//   if (country.region === "Africa") africa += country.population;
//   if (country.region === "Oceania") oceania += country.population;
// });

// const idioma = [
//   { region: "Americas", lista: americas },
//   { region: "Asia", lista: asia },
//   { region: "Europe", lista: europe },
//   { region: "Africa", lista: africa },
//   { region: "Oceania", lista: oceania }
// ];


// idioma.sort((a, b) => a.count - b.count);

// console.log(idioma);

// Países por Población (Ascendente): "Ordena los países por su población de menor a mayor."

// let americas = 0;
// let asia = 0;
// let europe = 0;
// let africa = 0;
// let oceania = 0;

// jsonData.forEach(country => {
//   if (country.region === "Americas") americas += country.population;
//   if (country.region === "Asia") asia += country.population;
//   if (country.region === "Europe") europe += country.population;
//   if (country.region === "Africa") africa += country.population;
//   if (country.region === "Oceania") oceania += country.population;
// });

// const idioma = [americas, asia, europe, africa, oceania]
// const sortedArr = idioma.sort((a, b) => a - b);
// console.log(sortedArr)



// Países por Área (Descendente): "Ordena los países por su área de mayor a menor."


// let americas = 0;
// let asia = 0;
// let europe = 0;
// let africa = 0;
// let oceania = 0;

// jsonData.forEach(country => {
//   if (country.region === "Americas") americas += country.area;
//   if (country.region === "Asia") asia += country.area;
//   if (country.region === "Europe") europe += country.area;
//   if (country.region === "Africa") africa += country.area;
//   if (country.region === "Oceania") oceania += country.area;
// });

// const idioma = [americas, asia, europe, africa, oceania]
// const sortedArr = idioma.sort((a, b) => a-b);
// console.log(sortedArr)




// Países Alfabéticamente por Nombre: "Ordena los países alfabéticamente por su nombre común."

// const common = jsonData.filter(country => country.name.common).sort((a,b) => a.name.common.localeCompare(b.name.common))
// console.log(common)

// Capitales Alfabéticamente: "Obtén un arreglo de todas las capitales únicas y ordénalas alfabéticamente."
const common = jsonData.filter(country => country.capital[0]).sort((a,b) => a.capital[0].localeCompare(b.capital[0]))
console.log(common)

// Países con Múltiples Idiomas (Ordenados): "Lista los nombres de los países que tienen más de un idioma oficial, ordenados alfabéticamente."
// const multiplesIdiomas = jsonData.filter(country =>{
//   let keys = Object.keys(country.languages[0]);
//   if(keys.length > 1){
//     const orden = jsonData.sort((a,b) => a.languages[keys].localeCompare(b.languages[keys]))
//     console.log(orden)
//   }
// })

// Imprimir Nombres y Regiones: "Utiliza forEach para imprimir en la consola el nombre de cada país y su región en el formato 'País: [nombre], Región: [región]'."

// Países Grandes en Asia: "Encuentra los 5 países más grandes (por área) en la región de 'Asia' y lista sus nombres y áreas." (Encadenar filter, sort, slice, map).

// Población Promedio por Continente: "Calcula la población promedio de los países para cada región (continente)."

// Nombres de Países que Limitan con 'USA': "Obtén una lista de los nombres de todos los países que tienen una frontera terrestre con 'USA'."

// Países Cuya Moneda es el Euro y Tienen X Millones de Habitantes: "Encuentra los nombres de los países que usan 'Euro' como moneda y tienen una población entre 20,000,000 y 50,000,000 habitantes."
  

 })









