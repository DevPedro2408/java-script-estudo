const f = function(...valores) {
    let res=0
    for(v of valores){
        res += v
    }
    
    return res
}

console.log(f(10,5))


const b = new Function("v1","v2","return v1+v2") //funcao construtor anonima

console.log(b(20,3))