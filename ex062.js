const carro = {
    marca: "Nissan",
    modelo: "Skyline",
    ano: 1999,
    cor: "Azul"
}

carro.ligado = false;

carro.ligar = function(){
    if(this.ligado){
        return "O carro já está ligado."
    } else {
        carro.ligado = true;
        return "Ligando o carro.";
    }
}

carro.desligar = function(){
    if(this.ligado){
        carro.ligado = false;
        return "Desligando o carro.";
    } else {
        return "O carro já está desligado";
    }
};

carro.obterDetalhes = function(){
    const estado = this.ligado ? "Ligado" : "Desligado";
    return `Marca: ${this.marca}, Modelo: ${this.modelo}, Ano: ${this.ano}, Cor: ${this.cor}, Estado: ${estado}`;
}

console.log(carro.ligar())
console.log(carro.desligar())
console.log(carro.ligar())
console.log(carro.obterDetalhes())