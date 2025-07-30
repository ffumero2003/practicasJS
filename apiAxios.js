import axios from 'axios';

axios.get('https://fakestoreapi.com/products')
  .then(response =>{
    // console.log(response.data)
    const data = response.data
    // 1. Filtrá todos los productos con un precio mayor al promedio general.
    //    Hint: usá reduce para calcular el promedio y luego filter para comparar.
  
    // // let arrProd = []
    // const sum = data.reduce((acum, current) => acum + current.price, 0)
    // const arrProd = data.map(prod => prod.title)
    // // console.log(arrProd)
    // const average = sum / arrProd.length
    // console.log(`This is the average of price of all product ${average}`)
    // data.filter(prod =>{
    //   if(prod.price > average){
    //     console.log(`Title: ${prod.title}. Price: ${prod.price}`)
    //   }
    // })

    // 2. Agrupá los productos por categoría y mostrá el total de productos en cada una.

    // const cat ={}
    // data.forEach(prod => {
    //   if(!cat[prod.category]){
    //     cat[prod.category] = []
    //   }
    //   cat[prod.category].push(prod.title)
    // })
    // console.log(cat)


    // 3. Ordená los productos por rating (de mayor a menor) y mostrá los 5 primeros.

    // const ratingArr = data.map(prod => prod.rating.rate).sort((a, b) => b - a)
    // console.log(ratingArr)


    // 4. Mostrá el título y precio de todos los productos que contengan la palabra "bag" (no importa mayúscula/minúscula).

    // const bag = data.filter(prod =>{
    //   if(prod.title.toLowerCase().includes("silicon")){
    //     return `${prod.title}: $${prod.price}`
    //   }
    //   //no hay nigun producto con la palabra bag, solo en el description
    // })
    // console.log(bag)


    // 5. Calculá cuánto costaría comprar un producto de cada categoría (suma por categoría, uno solo por tipo).

    // const sumPorCat = {}
    // data.forEach(prod =>{
    //   if(!sumPorCat[prod.category]){
    //     sumPorCat[prod.category] = []
    //   }
    //   if(sumPorCat[prod.category].length <= 0){
    //     sumPorCat[prod.category].push(prod.price)
    //   }
      
      
      
    // })
    
    // console.log(Object.values(sumPorCat[1]))
    // console.log(Object.keys(sumPorCat).length)

    // const sum = Object.values(sumPorCat).reduce((acum, curr) => acum + curr[0], 0)
    // console.log(sum)


    // 6. Mostrá los productos cuyo rating sea mayor a 4 y además tengan más de 200 reviews.
    // const mayorA = data
    // .filter(prod =>{
    //   // prod.rating.filter(r =>{
    //   //   console.log(r)
    //   // })
    //   const r = prod.rating.rate;
    //   const c = prod.rating.count;
    //   if(r > 4 && c > 200){
    //     return true
    //   }
    // }).map(prod => `${prod.id}: ${prod.title} and their rate:${prod.rating.rate} and count:${prod.rating.count}`)
    // console.log(mayorA)


    // 7. Mostrá todos los productos cuyo título tenga más de 5 palabras.
    // const palabras5 = data.filter(prod =>{
    //   if(prod.title.length < 40){
    //     return true
    //   }
    // }).map(prod => `${prod.title} tiene ${prod.title.length}`)
    // console.log(palabras5)


    // 8. Agrupá los productos por si su precio es “bajo” (< $50), “medio” ($50–$100) o “alto” (> $100).

    // const tipoDePrecio = {
    //   alto: [],
    //   medio: [],
    //   bajo: []
    // }
    // data.forEach(prod =>{
    //   // if(!tipoDePrecio.alto){
    //   //   tipoDePrecio.alto = []
    //   // }

    //   if(prod.price > 100){
    //     tipoDePrecio.alto.push(prod.title, prod.price)
    //   }
    //   if(prod.price > 50 && prod.price < 100){
    //     tipoDePrecio.medio.push(prod.title, prod.price)
    //   }
    //   if(prod.price < 50 ){
    //     tipoDePrecio.bajo.push(prod.title, prod.price)
    //   }
    // })
    // console.log(tipoDePrecio)


    // 9. Mostrá un array con todos los títulos de productos únicos que tienen la palabra “cotton” en la descripción.
    // const cottonArr = data.filter(prod =>{
    //   if(prod.description.toLowerCase().includes("cotton")){
    //     return true
    //   }
      
    // }).map(prod => `${prod.title} has cotton in :${prod.description}`)
    
    // console.log(cottonArr)


    // 10. Mostrá los productos cuya categoría sea “men’s clothing” o “women’s clothing” y cuesten más de $75.
    // const mensOrWomen = data
    // .filter(prod => (prod.category === "men's clothing" || prod.category === "women's clothing") && prod.price > 75)
    // .map(prod => `${prod.category}: ${prod.title} is ${prod.price}`)

    // console.log(mensOrWomen)


    // 11. Calculá el promedio de precio por categoría y mostrálos en un objeto (clave: categoría, valor: promedio).

    let obj = {}
    const porCat = data.forEach(prod => {
      const cat = prod.category
      if(!obj[cat]){
        obj[cat] = []
      }
      obj[cat].push(prod.price)
    })
    for(let clave in obj){
      const precios = obj[clave]
      const suma = precios.reduce((acc, precio) => acc + precio, 0)
      const promedio = Math.floor(suma / precios.length)
      console.log(obj[clave] = promedio)
    }
    console.log(obj)



    // 12. Mostrá el producto con el título más largo y el que tenga la descripción más corta.

    // const corto = data.reduce((acc, curren) => {
    //   return curren.title.length < acc.title.length ? curren : acc;
    // })
    // console.log(corto)
    
    // const largo = data.reduce((acc, curr) => {
    //   return curr.title.length > acc.title.length ? curr : acc;
    // })
    // console.log(largo)


    // 13. Ordená los productos por número de reviews (rating.count) y mostrá el top 3 de los menos comentados.

    const top = data.filter(prod => prod.rating.count).map(prod => prod.rating.count).sort((a,b) => a - b).slice(0,3)
    console.log(top)

    // 14. Verificá si todos los productos de la categoría “electronics” tienen rating mayor a 3.5 usando .every().
    const ratingMayorA35 = data.every(prod => prod.rating.rate > 3.5)
    console.log(ratingMayorA35)


    // 15. Mostrá todos los productos que tengan un rating menor al promedio general de rating (rating.rate).
   
    const rating = data.map(prod => prod.rating.rate)
    const sum = data.map(prod => prod.rating.rate).reduce((a,b) => a + b)
    const average = sum / rating.length
    const answer = data
    .filter(prod => {
      if(prod.rating.rate < average){
        return true
      }
    }).map(prod => `Los prouctos son ${prod.title} y es de ${prod.rating.rate}`)
    console.log(answer)
  })
  .catch(error =>{
    console.error(error)
  })