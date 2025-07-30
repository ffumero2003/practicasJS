// fetch('https://fakestoreapi.com/products')
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .catch(error => console.error(error))

// fetch('https://rickandmortyapi.com/api/location')
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .catch(error => console.error(error))


// fetch('https://rickandmortyapi.com/api/episode')
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .then(error => console.error(error))



// fetch('https://rickandmortyapi.com/api/character')
//   .then(response => response.json())
//   .then(data => console.log(data))
//   .catch(error => console.error(error))

// async function getData(){
//   try {
//     const response = await fetch('https://rickandmortyapi.com/api/location')
//     const data = await response.json()
//     console.log(data.results)
//   } catch(error){
//     console.error("Error", error)
//   }
// }
// getData()


// async function Data(){
//   try{
//     const response = await fetch('https://rickandmortyapi.com/api/episode')
//     const data = await response.json()
//     console.log(data.results)
//   } catch(error){
//     console.log("Error", error)
//   }
// }

// Data()


// async function Info(){
//   try{
//     const response = await fetch('https://rickandmortyapi.com/api/character')
//     const data = await response.json()
//     console.log(data.results)
//   } catch(error){
//     console.error(error)
//   }
// }
// Info()


// async function productos(){
//   try{
//     const response = await fetch('https://fakestoreapi.com/products')
//     const data = await response.json()
//     console.log(data)
//   } catch(error){
//     console.error(error)
//   }
// }
// productos()


import axios from 'axios'

// axios.get('https://fakestoreapi.com/products')
//   .then(response => console.log(response.data))
//   .catch(error => console.error(error))


// axios.get('https://rickandmortyapi.com/api/character')
//   .then(response => console.log(response.data.results))
//   .catch(error => console.error(error))


// axios.get('https://rickandmortyapi.com/api/location')
//   .then(response => console.log(response.data.results))
//   .catch(error => console.error(error))


// axios.get('https://rickandmortyapi.com/api/episode')
//   .then(response => console.log(response.data.results))
//   .catch(error => console.error(error))

// async function info(){
//   try{
//     const response = await axios.get('https://rickandmortyapi.com/api/episode')
//     console.log(response.data.results)
//   } catch(error){
//     console.error(error)
//   }
// }

// info()

// async function info(){
//   try{
//     const response = await axios.get('https://fakestoreapi.com/products')
//     console.log(response.data)
//   } catch(error){
//     console.error(error)
//   }
// }
// info()


// async function info(){
//   try{
//     const response = await axios.get('https://rickandmortyapi.com/api/location')
//     console.log(response.data.results)
//   } catch(error){
//     console.error(error)
//   }
// }

// info()











async function info(){
  try{
    const response = await axios.get('https://rickandmortyapi.com/api/character')
    console.log(response.data.results)
  } catch(error){
    console.error(error)
  }
}
info()