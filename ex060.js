const pessoa = {
    nome: "Frank Ocean",
    notas: [2, 3, 5, 10],

    calcularMediaNotas() {
        const soma = this.notas.reduce((acc, nota) => acc + nota, 0);
        return soma / this.notas.length;
    },

    classificarDesempenho() {
        const media = this.calcularMediaNotas();

        if (media >= 9){
            return `Desempenho excelente`;
        } else if (media >= 7.5){
            return "Bom desempenho";
        } else if (media >= 6){
            return "Desempenho regular";
        } else {
            return "Desempenho insuficiente";
        }
    }
}

console.log(pessoa.calcularMediaNotas());
console.log(pessoa.classificarDesempenho())