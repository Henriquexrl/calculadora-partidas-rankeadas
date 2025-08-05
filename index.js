function calcularNivel(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    if (vitorias < 10) {
        nivel = "Ferro";
    } else {
        if (vitorias >= 11) {
            if (vitorias <= 20) {
                nivel = "Bronze";
            }
        }

        if (vitorias >= 21) {
            if (vitorias <= 50) {
                nivel = "Prata";
            }
        }

        if (vitorias >= 51) {
            if (vitorias <= 80) {
                nivel = "Ouro";
            }
        }

        if (vitorias >= 81) {
            if (vitorias <= 90) {
                nivel = "Diamante";
            }
        }

        if (vitorias >= 91) {
            if (vitorias <= 100) {
                nivel = "Lendário";
            }
        }

        if (vitorias >= 101) {
            nivel = "Imortal";
        }
    }

    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

// Teste
let resultado = calcularNivel(75, 20);
console.log(resultado); // "O Herói tem de saldo de 55 está no nível de Ouro"
