//rest

function soma(...valores) {
    let tam = valores.length
    let res = 0

    for(let i = 0; i < tam; i++) {
        res += valores[i]
    }
    return res

}

console.log(soma(20, 230, 2))

function somar(...item){
    res = 0

    for(v of item) {
        res += v
    }
    return res
}

console.log(somar(2, 3))
