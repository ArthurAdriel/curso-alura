const carro = {
    marca: "Nissan",
    modelo: "Skyline",
    ano: 1999,
    cor: "Azul"
}

for(chave in carro){
    console.log(`${chave}: ${carro[chave]}`);
}

carro.dono = "Jason Duval"

for(chave in carro){
    console.log(`${chave}: ${carro[chave]}`);
}