
const nomeDoHeroi = "Felipe";
const idadeDoHeroi = 28;
const tipoDoHeroi = "mago"; 

class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

  
    atacar() {
        let ataque;

     
        switch (this.tipo) {
            case 'mago':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'um ataque indefinido';
        }

     
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}




const novoHeroi = new Heroi(nomeDoHeroi, idadeDoHeroi, tipoDoHeroi);

novoHeroi.atacar();