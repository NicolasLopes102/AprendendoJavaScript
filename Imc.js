const imc = (peso, altura) => peso / (altura * altura)
// const imc : função que vamos usar para calcular o imc.
// vai retornar peso sobre altura x (vezes) altura
const situação = (valor_imc) => {

    if(Valor_imc < 19.5)
        // if (estrutura de condição) valor_imc < (menor) que 19.5
        return "Abaixo do peso";
        // retornar valor

        else if(valor_imc < 25)
            return"Peso ideal(parabens)";

        else if(valor_imc < 30)
            return"Levemente acima do peso";

        else if(valor_imc < 35)
            return"Obesidade de grau I"

        else if(valor_imc < 40)
            return"Obesidade de grau II";

        else
            return"Obesidade de grau III";

}   


// alterando, metodo executar
const executar = () => {

    const peso = eval(document.getElementById("v1").value)

    // Alem de buscar o id do elemento e do documento. O eval está, transfor-
    // -mando o conteudo value : que é uma caixa de texto em numero, ou seja,
    // como é value é texto, mas o eval transformara tudo em numero

    const altura = eval(document.getElementById("v2").value)

    const v_imc = imc(peso,altura);

    // Calculando o imc

    const v_sit = situação(v_imc);

    // Calculando a situação e mostrar valores de cada if e else if

    alert(`imc:${v_imc.tofixed(2)}::Situação:${v_sit}`);

    // Vai apresentar o valor do IMC e situação, laém disso o tofixed(2) 
    // serve para diminuir as casas decimais, ou seja, vamos ter numeros
    // decimais do imc no maximo com apenas 2 casas

}