//classe
class heroi{
    constructor (nome, idade, tipo){
       this.nome = nome
       this.idade = idade
       this.tipo =  tipo
    }

    atacar(){
        //Método para atacar
        let ataque = ""

        //estrtutura de decisão
        if(this.tipo === "Mago"){
           ataque = "Magia"

        }else if(this.tipo === "Guerreiro"){
            ataque = "Espada"

        }else if(this.tipo === "Monge"){
            ataque = "Artes Marciais"

        }else if(this.tipo === "Ninja"){
            ataque = "Shuriken"
        }

        // saída final
        console.log(`O ${this.tipo} atacou usando ${ataque}`)
        
    }
}

// Herois (objetos)
const heroi1 = new heroi("Morgana", 30, "Mago")
const heroi2 = new heroi("Garen", 50, "Guerreiro")
const heroi3 = new heroi("cicero", 100, "Monge")
const heroi4 = new heroi("Naruto", 16, "Ninja")

//método para atacar
heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()
