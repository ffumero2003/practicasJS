const { toNamespacedPath } = require('path');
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
  



// Imprimir Nombres y Regiones: "Utiliza forEach para imprimir en la consola el nombre de cada país y su región en el formato 'País: [nombre], Región: [región]'."

// let arr = [];
// const nombresYRegion = jsonData.forEach(element => {
//   arr.push(`Pais: ${element.name.common}, Region: ${element.region}`)
// })
// console.log(arr)

// jsonData.forEach(country => {
//   console.log(`Pais: ${country.name.common} Region: ${country.region}`)
// })
  


// Países Grandes en Asia: "Encuentra los 5 países más grandes (por área) en la región de 'Asia' y lista sus nombres y áreas." (Encadenar filter, sort, slice, map).
// let count = 1
// const top5 = jsonData.filter(country => country.region === "Asia").sort((a,b) => a.area - b.area).slice(0,5).map(country => {
//   return `Top ${count++}: ${country.name.common}`;//count++ post increment, ++count incrementa antes por eso empieza en 1 y no en cero
  
// })
// console.log(top5)

// // Población Promedio por Continente: "Calcula la población promedio de los países para cada región (continente)."
// let regiones = {}
// const promedio = jsonData.forEach(country => {
//   const region = country.region;
//   if(!regiones[region]) regiones[region] = [];
//   const customObj = {
//     nombre: country.name.common,
//     population: country.population
//   }
//   regiones[region].push(customObj)
// })

// for(const region in regiones){
//   let total = 0
//   regiones[region].forEach(country => {
//     total += country.population
// })
//   let average = total / regiones[region].length;
//   console.log(`The average populy in ${region} is: ${average}`)
// }
// Nombres de Países que Limitan con 'USA': "Obtén una lista de los nombres de todos los países que tienen una frontera terrestre con 'USA'."
// let usaBorder = []
// const usa = jsonData.filter(country => {
//   for(let i = 0; i < country.borders.length; i++){
//     if(country.borders[i] === "USA"){
//       usaBorder.push(country.name.common);
//       console.log(country.name.common)
//     }
//   }
  
// })
// console.log(usaBorder)

// Países Cuya Moneda es el Euro y Tienen X Millones de Habitantes: "Encuentra los nombres de los países que usan 'Euro' como moneda y tienen una población entre 20,000,000 y 50,000,000 habitantes."
  const euro = jsonData.filter(country => {
    if("EUR" in country.currencies){
      if(country.population > 20000000 && country.population < 50000000){
        console.log(`${country.name.common} uses EURO and has a total populy of ${country.population}`)
      }
    }
    
  })
  

 });









