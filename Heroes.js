
class Heroi {
  constructor(name, age, type) {
    this.name = name
    this.age = age
    this.type = type
  }

  atacar() {
    let ataque;

    if (this.type === "mago") {
      ataque = "magia"
    } else if (this.type === "guerreiro") {
      ataque = "espada"
    } else if (this.type === "monge") {
      ataque = "artes marciais"
    } else if (this.type === "ninja") {
      ataque = "shuriken"
    } else {
      ataque = "ataque desconhecido"
    }

    console.log(`O ${this.type} atacou usando ${ataque}`)
  }
}

const heroi1 = new Heroi("Reikkan", 20 ,"mago")
const heroi2 = new Heroi("Sageharo",50 ,"guerreiro")
const heroi3 = new Heroi("Domank", 190 ,"monge")
const heroi4 = new Heroi("Fink", 34 ,"ninja")

heroi1.atacar()
heroi2.atacar()
heroi3.atacar()
heroi4.atacar()