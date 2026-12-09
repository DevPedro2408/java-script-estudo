//const cursos = ['html', 'css','javascript','php', 'react']
//let c = cursos.map((el) => {
 //  return el
//})
//console.log(c)

// let el = document.getElementsByTagName("div")

// el = [...el]

// el.map((e,i) => {
//     console.log(e)
//     e.innerHTML = "cursos"
// }
// )

let el = document.getElementsByTagName("div")

el = [...el]

const val = Array.prototype.map.call(el, ({innerHTML}) => innerHTML) 

const val2 = el.map(elen => console.log(elen))

// console.log(val)