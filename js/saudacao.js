function exercicio17() {
    alert("Saudação ao usuário");

    let nome = prompt("Digite o seu nome: ");
    let sexo = prompt("Digite seu sexo ('M' ou 'F'): ");

    if (sexo == "M") {
        alert(`Ilmo Sr. ${nome}`);
    } else if (sexo == "F") {
        alert(`Ilma Sra. ${nome}`);
    } else {
        alert("Sexo não identificado");
    }
}