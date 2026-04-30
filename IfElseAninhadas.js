let painel = document.getElementById("demo");

// Painel com o documento do elemento que está
// buscando o id "demo"

let hora = new Date().getHours();

// Objeto de data e hora do javascript

if (hora < 12 ) {

// estrutura de desição if. Condição que é 
// objeto de data e hora < (menor) que 12 horas
painel.innerHtml = "Bom dia!";

// innerHtml: alterando, conteudo interno de um elemento DOM, ou seja, es-
// tou alterando, o conteudo da tag de paragafo, que tem o id demo.
//  Vamos alterar a menssagem da tag de paragafo, ou seja, vai mudar
//  para um bom dia


} else if (hora < 18) {
    painel.innerHtml = "Boa tarde!";

    // Vamos alterar a menssagem da tag de paragrafo para um boa tarde

} else { 

    painel.InnerHtml = "Boa noite!";
    
}