function numeros() {
    let opcao;

    opcao = parseInt(document.getElementById("txtopcao").value);

    switch (opcao) {
        case 1:
            alert("Polícia Militar: 190");
            break;

        case 2:
            alert("Bombeiros: 193");
            break;

        case 3:
            alert("SAMU: 192");
            break;

        case 4:
            alert("Defesa Civil: 199");
            break;

        case 5:
            alert("Polícia Civil: 197");
            break;

        case 6:
            alert("Delegacia do Turista (DEAT): (21) 2332-2924");
            break;

        case 7:
            alert("Disque Denúncia: (21) 2253-1177");
            break;

        case 8:
            alert("Central de Atendimento à Mulher: 180");
            break;

        case 9:
            alert("Direitos Humanos: 100");
            break;

        case 10:
            alert("Procon: 151");
            break;

        case 11:
            alert("HemoRio: (21) 2332-8611");
            break;

        case 12:
            alert("Detran: (21) 3460-4040");
            break;

        case 13:
            alert("Disque Ambiente: (21) 2334-7910");
            break;

        default:
            alert("Opção inválida!");
    }
}