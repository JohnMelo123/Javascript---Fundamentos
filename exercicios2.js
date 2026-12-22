// Função retornada com template string:
function saudacao (nome) { 
    return 'Olá, ' + nome + '!'
}
console.log(saudacao("John Melo"))


// Função que recebe idade em anos e retorna em dias:
function converterIdade (idade) {
    return idade * 365
}
console.log(converterIdade(15))
console.log(converterIdade(21))


// Função de calculo de salário:
const calcularSalario = function (horas, salHora) {
    return `Salário igual a R$ ${horas * salHora}`
}
console.log(calcularSalario(176, 32.6))
console.log(calcularSalario(180, 50))


// Função de mes do ano:
function nomeDoMes (mes) {
    let meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
    return meses[mes-1]   
}
console.log(nomeDoMes(12))


// Função de teste Maior ou Igual:
function maiorOuIgual (x, y) {
    return x >= y? true:false
}
console.log(maiorOuIgual(5,20))
console.log(maiorOuIgual(14, 7))
console.log(maiorOuIgual('100', 22))

// Função Booleano e númerico inverso:
function inverso(valor) {
  if (typeof valor === "boolean") {
    return !valor;
  }

  if (typeof valor === "number") {
    return -valor;
  }

  return `booleano ou numérico esperado, mas o parâmetro é do tipo ${typeof valor}`;
}
console.log(inverso(true))
console.log(inverso(false))
console.log(inverso(5))
console.log(inverso(-27))
console.log(inverso('100'))

// Função 4 parametros(numero, minimo, maximo, inclusivo)
function estaEntre(numero, minimo, maximo, inclusivo = false) {
    if(numero > minimo && numero < maximo) {
        return true;    
    } else if (inclusivo === true) {
        return numero === minimo || numero === maximo;
    } else {
        return false
    }
}
console.log(estaEntre(10, 50, 100))
console.log(estaEntre(16, 100, 160))
console.log(estaEntre(3, 3, 150))
console.log(estaEntre(3, 3, 150, true))

// Função de multiplicação sem o operador de multiplicação
function multiplicar(a, b) {
  let resultado = 0;
  for (let i = 0; i < b; i++) {
    resultado += a;
  }
  return resultado;
}
console.log(multiplicar(4, 3)); // 12
console.log(multiplicar(5, 0)); // 0 (o loop nem executa)
console.log(multiplicar(0, 7)); // 0 (soma 0 sete vezes)
console.log(multiplicar(0, 0)); // 0
// Não consegui fazer, foco em estudo no loop 'for'.

// Função de repetir Array
function repetir(elemento, quantRepeticao) {
  const resultado = [];

  for (let i = 0; i < quantRepeticao; i++) {
    resultado.push(elemento);
  }

  return resultado;
}
console.log(repetir("código", 2))
console.log(repetir(7, 3)) 
console.log(repetir(20, 12))
// Não consegui fazer, foco em estudo no loop 'for'
// Tentei utilizar 'forEach' , mas ele so percorre os itens de um array que ja existe. 


/* Função que recebe número como parametro e retorna uma string com o simbolo "+" ]
na quantidade especificada no parametro: */
function simboloMais (numero) { 
  let resultado = ""
  for (let c = 0; c < numero; c++) {
    resultado += "+"
  }
  return resultado 
}
console.log(simboloMais(2))
console.log(simboloMais(4))
/* Mais uma vez.. não utilizei a lógica da estrutura de control: for, para
aplicar uma ação a cada vez que o contador fosse para o valor seguinte */

/* Função que recebe um Array e retorna o primeiro e o ultimo elemento desse Array 
como um novo Array: */
function getFirstAndLastElement(array) {
  return [array[0], array[array.length - 1]];
}
console.log(getFirstAndLastElement([7, 14, "olá"]))
console.log(getFirstAndLastElement([-100, "aplicativo", 16]))

/* Função que recebe um objeto, e a propriedade desse objeto como parametro; e retorna
a cópia do objeto sem a propriedade dele: */
function removerPropriedade(obj, propriedade){
  const copia = {...obj}
  delete copia[propriedade]
  return copia
}
console.log(removerPropriedade({a: 1, b: 2}, "a"))
console.log(removerPropriedade({id: 20, nome: "caneta", descricao: "Não preenchido"}, "descricao"))
/* O que me faltou para finalizar o código: conhecimento correto acerca do 
(spread) -> {...obj}, onde foi criado um novo objeto com as mesmas propriedades(uma copia). */

/* Função que recebe um Array de elementos e retorna um Array somente com os números
presentes no Array recebido como parametro */
function filtrarNumeros(array) {
  return array.filter((item) => typeof item === "number");
}
console.log(filtrarNumeros(["Javascript", 1, "3", "Web", 20]))
console.log(filtrarNumeros(["a", "c"]))

/* Função que recebe um array de números e retorna um array com todos os números pares e que
também tenham indices pares */
function getOnlyParesDeIndicesPares(array = []) {
  return array.filter((valor, i) => valor % 2 === 0 && i % 2 === 0)
}
console.log(getOnlyParesDeIndicesPares([1, 2, 3, 4]))    
console.log(getOnlyParesDeIndicesPares([10, 70, 22, 43])) 

/* Função que recebe um número correspondente a um ano e retorna se ele é bissexto ou não */
function checarAnoBissexto(ano) {
  return (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0)
}
console.log(checarAnoBissexto(2020))
console.log(checarAnoBissexto(2100))

/* forma errada: (ano % 4 == 0 ) || (ano % 100 == 0 && ano % 400 == 0)*/

/* Função que recebe um array de números, e retorna a soma de todo eles*/
/* forEach:*/
function somarNumeros(numeros) {
    let resultado = 0
    numeros.forEach(numero => resultado += numero)
    return resultado 
}
console.log(somarNumeros([1, 2, 3]))

/*for in:*/
function somarNumeros(numeros) {
    let resultado = 0
    for(n in numeros) {
        resultado += numeros[n]
    }
    return resultado
}
console.log(somarNumeros([4, 5, 6]))

/* Função que recebe como parâmetro um objeto e retorna um array de arrays(matriz), em que cada elemento é um array é formado pelos pares chave/valor que corresponde a um atributo do objeto. */

// Utilizando .push()
function ObjetoParaArray(obj = {}) {
    let matriz = [];

    for (let e in obj) {
        matriz.push([e, obj[e]]);
    }

    return matriz;
}
// Utilizando Object.entries()
function ObjetoParaArray(obj = {}) {
    return Object.entries(obj);
}

console.log(ObjetoParaArray({ nome: 'John', profissão: 'Engenheiro de Software'})) /* irá retornar [[ chave/valor ], [ chave/valor ] ] */

// Função que recebe um array de produtos e retorna o total das despesas. (Os produtos possuem nome categoria e preço)

function despesasTotais(produtos) {
  let precoTotal = 0

  produtos.forEach(function verificarDespesas(produto) {
    precoTotal += produto.preco
  })

  return precoTotal
}

console.log(despesasTotais([{nome: "Jornal online", categoria: "Informação", preco: 89.99},
  { nome: "Cinema", categoria: "Entretenimento", preco: 150 }
]))
console.log(despesasTotais([{ nome: 'Notebook', categoria: 'Eletronicos', preco: 2500.99 },
  { nome: 'Nintendo Switch', categoria: 'Eletronicos', preco: 1710.55 }
]))
console.log(despesasTotais([{ nome: 'Carro', categoria: 'Automóveis', preco: 10000.99 },
  { nome: 'ármario', categoria: 'Móveis', preco: 350.89 }
]))

/* Função que recebe um array com uma quantidade indeterminada de números, e retorna a média simples desses números.*/

function calcularMedia(numeros) {
    let soma = 0
    for ( let n of numeros) {
        soma += n
    }
    let media = soma / numeros.length
    return media
}
console.log(calcularMedia([55, 45]))
console.log(calcularMedia([1, 2, 3, 4, 5]))
console.log(calcularMedia([0, 10]))
console.log(calcularMedia([6.7, 3.3]))


/* Função que recebe a base e altura de um triângulo e retorna a área desse triângulo (A precisão deve ser de duas casa decimais arredondando se necessário)*/
function areaDoTriangulo(base, altura) {
  let resultado = (base * altura) / 2
  return resultado.toFixed(2)

}
console.log(areaDoTriangulo(10, 15))
console.log(areaDoTriangulo(45.6, 21))
console.log(areaDoTriangulo(9, 5))

/* Função que recebe um array de números e retorna o menor número desse array */
function menorNumero(numeros) {
  let menor = numeros[0]
  for(let n of numeros) {
    if(n < menor) {
      menor = n
    }
  }
  return menor
}

function menorNumero(numeros) {
  let menor = numeros[0]
  numeros.forEach(function verificar(numero) {
    if(numero < menor) {
      menor = numero
    }
   }
  )
  return menor
}
console.log(menorNumero([10, 5, 35, 65]))
console.log(menorNumero([5, -15, 50, 3]))
console.log(menorNumero([1, 2, 3, 4, 5]))

/* Função que recebe como parametro um número de 1 a 10. Internamente, na função será gerado um número aleatório 
de 1 a 10. A função deverá retornar se o parametro de entrada foi igual ao número sorteado internamente.
Se o valor fornecido for sorteado, retorne "Parabens!, o numero sorteado foi X". */
function funcaoDaSorte(numero) {

}

console.log(funcaoDaSorte(10))
console.log(funcaoDaSorte(5))
console.log(funcaoDaSorte(5))

/* Função que recebe como parametro um número de 1 a 10. Internamente, na função será gerado um número aleatório 
de 1 a 10. A função deverá retornar se o parametro de entrada foi igual ao número sorteado internamente.
Se o valor fornecido for sorteado, retorne "Parabens!, o numero sorteado foi X". Se não, retorne "Que pena! o número sorteado foi X*/
function funcaoDaSorte(numero) {
  let numAleatorio = Math.floor(Math.random() * (10))+ 1;
  if(numero === numAleatorio) { 
    return `Parabéns!! o número sorteado foi o ${numAleatorio}`
  } else {
    return `Que pena! o número sorteado foi o ${numAleatorio}`
  }
}

console.log(funcaoDaSorte(10))
console.log(funcaoDaSorte(5))
console.log(funcaoDaSorte(5))

/* Função que recebe uma string como parâmetro e conta quantas palavras possui */

function contarPalavras(string = "") {
  let quantPalavra = 1
  for(let caractere of string) {
    if( caractere === " "){
    quantPalavra ++
    } 
  }
  return quantPalavra
}

console.log(contarPalavras("Sou uma frase"))
console.log(contarPalavras("Me divirto aprendendo a programar"))

/* Função que recebe um caractere e uma string como parâmetros e retorna a quantidade de vezes que o caractere se repete na string. (a função deverá ser case sensitive, ou seja, diferenciar maiusculas de minusculas)*/ 
function contarCaractere(caractere, string = ""){
  let quant = 0
  for(let letra of string) {
    if(caractere === letra) {
      quant ++
    }
  }
  return quant
}

console.log(contarCaractere("r", "A sorte favorece os audazes"))
console.log(contarCaractere("c", "Conhece-te a ti mesmo"))

/* Função que recebe dois parâmetros: uma palavra (string) e um array de strings. A função deverá filtrar e retornar apenas as palavras do array que contenham a string passada no primeiro parâmetro. */

function buscarPalavraSemelhantes(palavra, arrayDeString = [""]){
  return arrayDeString.filter((string) => {
    return string.includes(palavra) 
  })
}
console.log(buscarPalavraSemelhantes("pro", ["programação", "mobile", "profissional"]))
console.log(buscarPalavraSemelhantes("python", ["javascript", "java", "c++"]))
console.log(buscarPalavraSemelhantes("game", ["gamedesign", "game developement", "art direction"]))


/* Função que recebe uma string como parametro e retorna a string somente com as consoantes, sem as vogais. */

function removerVogais(string) {
  let vogais = ["a", "e", "i", "o", "u"] 
  let palavrafinal = ""
  for(let letra of string) {
    if(!vogais.includes(letra)){
      palavrafinal += letra
    }
  }
  return palavrafinal
}
console.log(removerVogais("Cod3r"))
console.log(removerVogais("Programação"))
console.log(removerVogais("Orientação a objetos"))

/* Função que recebe um objeto como parametro e retorna um outro objeto ao objeto recebido como parametro, porém com as posições das chaves e valores invertidos. */

// Estrutura for/in:
function inverter(obj) {
  let objNovo = {}
  for(chave in obj) {
    objNovo[obj[chave]] = chave
  }
 return objNovo
}
console.log(inverter({lapis: 1, caneta: 2, borracha: 3}))

// metodo forEach pelo Object.entries:
function inverter(obj) {
  novoObj = {}
  Object.entries(obj).forEach(([chave, valor]) => {
    novoObj[valor] = chave
  })
 return novoObj
}
console.log(inverter({a: 1, b: 2, c: 3}))


