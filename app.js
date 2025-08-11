let amigos = [];


function agregarAmigo(){
    let nombreAmigo = document.getElementById("amigo").value.trim();

    if (nombreAmigo === ""){
        alert("Por favor inserte un nombre valido!");
       // document.getElementById("añade").removeAttribute("disabled");

    }else if(amigos.includes(nombreAmigo)){
        alert("Ese nombre ya fue agregado");
    }else{
        amigos.push(nombreAmigo);
        document.getElementById("amigo").value="";    
        listaAmigos();            
    }
    
    
    limpiarCaja();

    return;

}

function limpiarCaja(){
    let valorCaja = document.getElementById("amigo").value="";
}

function listaAmigos(){
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for (let amigo of amigos){
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
}    
}

function sortearAmigo(){
    if (amigos.length === 0){
        alert("no hay amigos para sortear.")
        return
    }
    let sorteo = Math.floor(Math.random()*amigos.length);
    let amigoSorteo = amigos[sorteo];
    console.log(amigoSorteo);
    //return amigoSorteo;    
    let result = document.getElementById("resultado");
    result.innerHTML = "EL amigo sorteado es: " + amigoSorteo;
    document.getElementById("listaAmigos").style.display="none";
    document.getElementById("amigo").setAttribute("disabled","true");
    
    return  amigoSorteo;
    
    
}




