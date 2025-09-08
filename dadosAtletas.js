class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    calculaCategoria() {
        if (this.idade >= 16) {
            return "Adulto";
        } else if (this.idade >= 14) {
            return "Intermediário";
        } else if (this.idade >= 12) {
            return "Juvenil";
        } else if (this.idade >= 9) {
            return "Infantil";
        } else {
            return "Você não é atleta válido";
        }
    }

    calculaIMC() {
        return this.peso / (this.altura * this.altura);
    }

    calculaMediaValida() {
     
        let notasParaCalculo = this.notas.slice(); 
        
        // Ordena as notas e remove a maior e a menor
        notasParaCalculo.sort((a, b) => a - b);
        notasParaCalculo.shift();
        notasParaCalculo.pop();
 
        const somaNotas = notasParaCalculo.reduce((total, nota) => total + nota, 0);
        
        return somaNotas / notasParaCalculo.length;
    }

    obtemNomeAtleta() {
        return this.nome;
    }

    obtemIdadeAtleta() {
        return this.idade;
    }

    obtemPesoAtleta() {
        return this.peso;
    }  

    obtemNotasAtleta() {
        return this.notas;
    }

    obtemCategoria() {
        return this.calculaCategoria();
    }

    obtemIMC() {
        return this.calculaIMC();
    }

    obtemMediaValida() {
        return this.calculaMediaValida();
    }
}

// Exemplo de uso:
const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

console.log("Nome do atleta:", atleta.obtemNomeAtleta());
console.log("Idade do atleta:", atleta.obtemIdadeAtleta());
console.log("Peso do atleta:", atleta.obtemPesoAtleta());
console.log("Notas do atleta:", atleta.obtemNotasAtleta());
console.log("Categoria:", atleta.obtemCategoria());
console.log("IMC:", atleta.obtemIMC().toFixed(2));
console.log("Média válida:", atleta.obtemMediaValida().toFixed(2));