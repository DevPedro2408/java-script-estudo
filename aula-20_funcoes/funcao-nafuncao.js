// Cria a função arrow "soma" que agrupa todos os argumentos no array "valores" (rest parameter)
const soma = (...valores) => {
  // Função interna que recebe o array "val" e calcula a soma
  const somar = (val) => {
    let res = 0; // Acumulador inicializado em 0
    for (v of val) // Percorre cada número "v" do array "val"
      res += v; // Soma o número atual ao acumulador
    return res; // Retorna o total somado
  };
  return somar(valores); // Chama "somar" com os valores e retorna o resultado final
};

console.log(soma(20, 20, 29)); // Executa soma(20, 20, 29) e exibe 69 no console

valor = [10,20, 17]

console.log(soma(...valor))