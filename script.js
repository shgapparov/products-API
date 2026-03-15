// API --- Aplication Programming Interface
let grid = document.querySelector('.grid')
let temp = document.getElementById('template')
fetch('https://fakestoreapi.com/products')
.then(malumot=>malumot.json())
.then(data=>{
  
    
    data.forEach(qator => {
        const nusxa = temp.content.cloneNode(true)
        let rasm = nusxa.querySelector('.photo')
        let nom = nusxa.querySelector('.nom')
        let reyting = nusxa.querySelector('.reyting')
        let narx = nusxa.querySelector('.narx')
        
        rasm.src =qator.image;
        nom.innerText = qator.title
        narx.innerText=`${qator.price} $`
        reyting.innerText=`⭐${qator.rating.rate}`
        grid.append(nusxa)
    });
})

