function* cores() {
    yield 'vermelho'
    yield 'verde'
    yield 'azul'
}

const itc = cores()

console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)


function* perguntas() {
    const nome = yield 'qual seu nome'
    const esporte = yield 'qual e o seu esporte favorito?'
    return 'seu nome e '+ nome +', seu esporte favorito e '+esporte
}

const itp = perguntas()

console.log(itp.next().value)
console.log(itp.next('bruno').value)
console.log(itp.next('natacao').value)


console.log('------------------------')

function* contador() {
    let i = 0
    while(true){
        yield i++
    }
}

const itco = contador()

for (let i = 1; i < 10; i++){
    console.log(itco.next().value)
}


