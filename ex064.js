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

Object.defineProperty(carro, "placa", {
    value: "JHK-1999",
    enumerable: false,
    writable: true,
    configurable: true
});

const carroNovo = {
    marca: "Porsche",
    modelo: "Cayenne",
    ano: 2018,
    cor: "Roxo"
}

const carroComNovosDetalhes = {
    ...carro,
    ...carroNovo
}

for (const chave in carroComNovosDetalhes) {
    if (typeof carroComNovosDetalhes[chave] !== "function") {
        console.log(`${chave}: ${carroComNovosDetalhes[chave]}`);
    }
}

console.log("Placa no carro original:", carro.placa);