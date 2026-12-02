const contaBancaria = {
    titular: "Travis Scott",
    saldo: 13000,
    depositar: function(numero){
        this.saldo += numero
        return `Você depositou ${numero}, e sua conta tem o saldo de ${this.saldo} agora.`
    },
    sacar: function(numero){
        if(this.saldo < numero){
            return "Você não tem saldo suficiente."
        } else {
            this.saldo -= numero;
            return `Você sacou ${numero}, e sua conta tem o saldo de ${this.saldo} agora.`
        }
    }
}

const cliente = {
    nome: contaBancaria.titular,
    conta: contaBancaria,
    mostrarSaldo: function(){
        return `Cliente: ${this.nome} | Saldo: ${this.conta.saldo}`
    }
}

console.log(contaBancaria.depositar(13000))
console.log(contaBancaria.sacar(1000))
console.log(cliente.mostrarSaldo(cliente));
