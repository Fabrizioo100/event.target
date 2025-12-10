let btn1 = document.getElementById("div")
let body = document.body
btn1.addEventListener("click", click)

function click(event){
    event.target.style.backgroundColor = "black"
    event.target.style.color = "white"
    if(event.target.tagName == "BUTTON"){
        event.target.textContent = "Clickeado"
    }else{
        event.target.remove()
        let btnN = document.createElement("button")
        btnN.textContent = "Div eliminado"
        body.append(btnN)
    }
}

let idk = document.getElementById("div2").addEventListener("click", (event) => {
    alert("click en: " + event.target.textContent)
})

let div3 = document.getElementById("div3").addEventListener("click", (e) =>{
    alert("Se hizo click en la imagen: " + e.target.id)
    e.target.style.border = "5px solid red";
})

let tablero = document.querySelector("#tablero") 
    for(let i = 0; i<16; i++){
        let divs = document.createElement("div")
        divs.style.backgroundColor = "grey"
        tablero.append(divs)
    }

    tablero.addEventListener("click", (e) =>{
            e.target.style.backgroundColor = "green"
    })

