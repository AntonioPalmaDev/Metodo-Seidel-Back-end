function gaussSeidel(A, b, maximoDeInteracao = 50, tolerancia = 0.05) {
    const n = A.length;
    let x = new Array(n).fill(0);      // chute inicial x^(0) = 0
    let xOld = [...x];

    // ------------------------
    // Funções de critério de convergência
    // ------------------------
    function criterioLinhas() {
        console.log(">>> Critério das Linhas (diagonal dominante por linha):");
        let ok = true;
        for (let i = 0; i < n; i++) {
            let soma = 0;
            for (let j = 0; j < n; j++) if (j !== i) soma += Math.abs(A[i][j]);
            console.log(`Linha ${i + 1}: |a[${i+1},${i+1}]| = ${Math.abs(A[i][i])}, soma outros = ${soma} → ${Math.abs(A[i][i]) > soma}`);
            if (Math.abs(A[i][i]) <= soma) ok = false;
        }
        console.log("Resultado final:", ok, "\n");
        return ok;
    }

    function criterioColunas() {
        console.log(">>> Critério das Colunas (diagonal dominante por coluna):");
        let ok = true;
        for (let j = 0; j < n; j++) {
            let soma = 0;
            for (let i = 0; i < n; i++) if (i !== j) soma += Math.abs(A[i][j]);
            console.log(`Coluna ${j + 1}: |a[${j+1},${j+1}]| = ${Math.abs(A[j][j])}, soma outros = ${soma} → ${Math.abs(A[j][j]) > soma}`);
            if (Math.abs(A[j][j]) <= soma) ok = false;
        }
        console.log("Resultado final:", ok, "\n");
        return ok;
    }

    function criterioSassenfeld() {
        console.log(">>> Critério de Sassenfeld:");
        let beta = new Array(n).fill(0);
        for (let i = 0; i < n; i++) {
            let soma = 0;
            for (let j = 0; j < n; j++) {
                if (j !== i) soma += Math.abs(A[i][j]) * (j < i ? beta[j] : 1);
            }
            beta[i] = soma / Math.abs(A[i][i]);
            console.log(`β${i+1} = ${soma} / |${A[i][i]}| = ${beta[i].toFixed(4)}`);
        }
        console.log(`Máximo β = ${Math.max(...beta).toFixed(4)} → ${Math.max(...beta) < 1}`);
        console.log("Resultado final:", Math.max(...beta) < 1, "\n");
        return Math.max(...beta) < 1;
    }

    console.log("=== Critérios de Convergência ===");
    criterioLinhas();
    criterioColunas();
    criterioSassenfeld();
    console.log("=================================\n");

    // ------------------------
    // Primeira iteração (iteração 0) usando zeros, mas atualizando sequencialmente
    // ------------------------
    console.log("=== Iterações do Método de Gauss-Seidel ===");
    console.log(`Chute inicial: x^(0) = [${x.map(v => v.toFixed(6)).join(", ")}]`);

    for (let i = 0; i < n; i++) {
        let soma = b[i];
        for (let j = 0; j < n; j++) {
            if (j !== i) soma -= A[i][j] * x[j]; // usa x[j] mais recente
        }
        x[i] = soma / A[i][i]; // atualiza x[i] imediatamente
    }

    console.log(`Iteração 0 (Seidel): x = [${x.map(v => v.toFixed(6)).join(", ")}]`);
    xOld = [...x];

    // ------------------------
    // Iterações seguintes
    // ------------------------
    for (let k = 1; k <= maximoDeInteracao; k++) {
        for (let i = 0; i < n; i++) {
            let soma = b[i];
            for (let j = 0; j < n; j++) {
                if (j !== i) soma -= A[i][j] * x[j];
            }
            x[i] = soma / A[i][i];
        }

        console.log(`Iteração ${k}: x = [${x.map(v => v.toFixed(6)).join(", ")}]`);

        // Critério de parada (distância relativa)
        let num = 0, den = 0;
        for (let i = 0; i < n; i++) {
            const diferenca = Math.abs(x[i] - xOld[i]);
            num = Math.max(num, diferenca);
            den = Math.max(den, Math.abs(x[i]));
        }
        const erroRel = num / den;
        console.log(`Distância relativa = ${erroRel.toFixed(6)}`);
        console.log("------------------------------------------------");

        if (erroRel < tolerancia) {
            console.log(`Convergência atingida na iteração ${k} ✅`);
            break;
        }

        xOld = [...x];
    }

    console.log("==========================================\n");
    return x;
}

// Matriz
const A = [
    [5, 1, 1],
    [3, 4, 1],
    [3, 1, 2]
];
const b = [5, 1, 9];

gaussSeidel(A, b);
