function calcularimc(){

    let valorpeso = document.getElementById("peso").value;
    let valoraltura = document.getElementById("altura").value;
    

    let valorimc = valorpeso / (valoraltura*valoraltura);

    document.getElementById("resultadoimc").textContent = "Valor do seu IMC é : " +valorimc;

}