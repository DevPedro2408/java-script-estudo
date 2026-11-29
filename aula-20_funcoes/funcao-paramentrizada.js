function soma(n1 = 0, n2 = 0) {  // dois parametros
    res= n1+n2
    console.log(res)
}

soma(4, 8)

function nomes (nome){  //apenas um paremetro
    console.log(nome)
}

nomes  ("lucas")
nomes ("paulo")
nomes ("marcos")

console.log("----------------------")

function multiplicacao (v1 = 0, v2 = 0){
    return v1 * v2
}

console.log(multiplicacao(2, 8))

console.log("----------------")

valor = []

function add(v) {
    valor.push(v) // adiciona na array
}

add (20)

add (2)

add (3)

console.log(`os valores adicionados foram ${valor}`)
