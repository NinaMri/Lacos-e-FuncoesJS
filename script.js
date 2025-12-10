//EXERCÍCIO 1
function exercicio1() {
    console.clear();

    for(let i = 1; i <= 10; i++){
        console.log(i); 
    }
    alert("Resultado no console.");
}
//----------------------------------------------------------------------
//EXERCÍCIO 2
function exercicio2() {
    console.clear();

    let soma = 0;
    for (let i = 1; i <= 50; i++) {
        soma += i;
    }
    console.log("Resultado: "+soma);
    alert("Resultado no console.");
}
//----------------------------------------------------------------------
//EXERCÍCIO 3
function exercicio3() {
    console.clear();

    let numero = Number(prompt("Digite um número para iniciar a contagem regressiva: "));

    if (isNaN(numero)) {
        alert("Digite um número válido!");
        return;
    }

    for (let i = numero; i >= 0; i--) {
        console.log(i)
    }
    alert("Contagem finalizada! \nResultado no console.");
}
//----------------------------------------------------------------------
//EXERCÍCIO 4
function exercicio4() {
    console.clear();

    let entrada;
    let historico = [];

    do {
        entrada = prompt("Digite qualquer coisa (digite 'OK' para parar):");

        historico.push(entrada);

        console.log(entrada);

    } while (entrada.toUpperCase() !== "OK");

    console.log("Você digitou 'Ok'. Encerrando...");
    alert("Loop encerrado.");
}
//----------------------------------------------------------------------
//EXERCÍCIO 5
function exercicio5() {
    console.clear();

    let numero = Number(prompt("Digite um número para ver sua tabuada: "))

    if (isNaN(numero)) {
        alert("Digite um número válido!");
        return;
    }

    for (let i = 1; i <= 10; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
    alert("Veja a tabuada no console!");
}
//----------------------------------------------------------------------
//EXERCÍCIO 6
function exercicio6() {
    console.clear();

    let numero = 1;
    let pares = 0;


    while (numero <= 100){
        if (numero % 2 === 0) {
            pares++;
        }
        numero++;
    }
    console.log("Total de números pares entre 1 e 100: "+pares);
    alert("Total de números pares entre 1 e 100: "+pares);
}
//----------------------------------------------------------------------
//EXERCÍCIO 7
function exercicio7() {
    console.clear();

    let palavra = prompt("Digite uma palavra: ")

    if (!palavra) {
        alert("Você não digitou nada!");
        return;
    }

    for (let i = 0; i < palavra.length; i++) {
        console.log(palavra[i]);
    }
    alert("Resultado no console.");
}
//----------------------------------------------------------------------
//EXERCÍCIO 8
function exercicio8() {
    console.clear();

    function quadrado(numero){
    return numero * numero
    }

    let valor = Number(prompt("Digite um número: "));

    if (isNaN(valor)) {
            alert("Digite apenas números.");
            return;
        }

    let resultado = quadrado(valor);

    console.log("O quadrado de "+valor+" é: "+resultado);
    alert("O quadrado de "+valor+" é: "+resultado);
}
//----------------------------------------------------------------------
//EXERCÍCIO 9
function exercicio9() {
    console.clear();

    let frase = prompt("Digite uma frase: ");
    let nVezes = Number(prompt("Digite um número de quantas vezes deseja repetir: "));

    if (isNaN(nVezes) || nVezes <= 0){
        alert("Número inválido!");
        return;
    }

    for (let i = 1; i <= nVezes; i++) {
        console.log(i + ": " + frase);
    }
    alert("Frase repetida no console " + nVezes + " vezes.");
}
//----------------------------------------------------------------------
//EXERCÍCIO 10
function exercicio10() {
    console.clear();

    const senhaCorreta = "Nina linda";
    let tentativas = 3;

    while (tentativas > 0) {
        let senha = prompt(`Diga a senha (${tentativas} tentativa(s)):`);

        if (senha === senhaCorreta) {
            console.log("Senha correta!");
            alert("Senha correta!");
            return;
        }
        console.log("Senha incorreta");
        tentativas--;
    }
    alert("Acesso bloqueado");
    console.log("Acesso bloqueado");
}