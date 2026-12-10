// 1 способ

// fetch('https://catfact.ninja/facts')
//     .then(response => response.json())
//         //         => console.log(response)
//     .then(data => console.log(data))

// 2 способ


// text = document.getElementById('text')
// breedsDiv = document.getElementById('breeds')

// async function getData(){
//     try{
//         let response = await fetch('https://catfact.ninja/facts')
//         let data = await response.json()

//         data.data.forEach(item =>{
//             let paragraf = document.createElement('p')
//             paragraf.textContent = item.fact
//             text.appendChild(paragraf);
//         })
//     }
//     catch{
//         text.innerText = 'No facts'
//         console.log(error)
//     }

// }

// getData()

breedsDiv = document.getElementById('breeds')

async function getBreed(){
    let response = await fetch('https://catfact.ninja/breeds')
    let data = await response.json()

    data.data.forEach(item =>{

        let card = document.createElement('div')

        card.innerHTML = `
            <p>${item.breed}</p>
            <p>Страна: ${item.country}</p>
            <p>Происхождение: ${item.origin}</p>
            <p>Шерсть: ${item.coat}</p>
            <p>Окрас: ${item.pattern}</p>
        `;

        breedsDiv.appendChild(card);
    })

}

getBreed()
