/*
class Animal {
    constructor(nome) {
        this.nome = nome
    }
}

class Girafa extends Animal {
    constructor(nome) {
        super(nome)
    }
}

class Cachorro extends Animal {
    constructor(nome, raca) {
        super(nome)
        this.raca = raca
    }
}

cachorro = new Cachorro("Rex", "Labrador")
console.log(cachorro.nome)
console.log(cachorro.raca)
*/


function Animal(nome) {
        this.nome = nome
}

function Cachorro(nome, raca) {
    Animal.call(this, nome)
    this.raca = raca
}

cachorro = new Cachorro("Rex", "Labrador")
console.log(cachorro.nome)
console.log(cachorro.raca)