let painel = document.getElementById("demo");

// Nome significado painel. Procurando o id do elemento que está no docu-
// mento.

let hora = new date().getHours();

// nome significativo hora. Objeto de data e hora
painel.innerHTML = 
(hora < 12) ? "Bom dia!":
(hora > 12 && hora < 18) ? "Boa tarde!":
"boa noite";