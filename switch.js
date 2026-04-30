let day = eval(prompt("numero:"));

// prompt : Serve para fazer a entrada e saida de dados, ou seja uma caixa
// de entrada que serve para inserir dados

// switch comando que permite escolher entre 1, ou mais expressões

// new date() : Permite manipular Datas, neste caso usamos para dias da semana
switch (new Date().getDay()) {
    // case 0: caso 0. Domingo
    case 0: day = "Domingo"; 
    
    break; 

    // break; : Utilizado para quebrar linhas. Pula os casos (cases).

    // case 1: caso 1. Segunda 

    case 1: day = "Segunda";
        
        break;

        // Quebrar

        // case 2: caso 2. Terça

        case 2: day = "Terça";

        break;

        // Quebrar

        // case 3: caso 3. Quarta

        case 3: day = "Quarta";

        break;

        // Quebrar

        // case 4: caso 4. Quinta

        case 4: day = "Quinta";

        break;
        
        // Quebrar

        // case 5: caso 5. Sexta

        case 5: day = "Sexta";

        break;

        // Quebrar

    default:day="Sabado";

    // Vai retornar se o usuário digitar o numero 6, ou outro numero acima
    // de 6, ou seja, 6, 7, 8, 9, 10
        break;

        // Quebrar
}

document.getElementById("demo").innerHtml="Hoje é +day";

// // document.getElementById("demo").innerHtml="" Aqui vou alterar o
// texto da tag de paragafo, após o usuario escolher o numero

