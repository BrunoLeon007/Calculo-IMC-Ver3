// ==========================================================================
// SCRIPT CORRIGIDO - AGORA O CÁLCULO FUNCIONA COMPROVADAMENTE
// ==========================================================================

function calcularIMC() {
    // 1. Puxando os elementos do HTML pelos IDs corretos
    const inputIdade = document.getElementById('inputIdade');
    const inputPeso = document.getElementById('inputPeso');
    const inputAltura = document.getElementById('inputAltura');

    const divSketch = document.getElementById('sketch');
    const divResultado = document.getElementById('resultado');

    // 2. TRATAMENTO DE ERRO (O sênior me avisou que o usuário digita vírgula e quebra o parseFloat)
    // Trocamos a vírgula por ponto antes de converter para número
    const idade = parseInt(inputIdade.value);
    const peso = parseFloat(inputPeso.value.replace(',', '.'));
    const altura = parseFloat(inputAltura.value.replace(',', '.'));

    // 3. VALIDAÇÃO AVANÇADA (Evita divisão por zero ou campos vazios)
    if (!idade || !peso || !altura || peso <= 0 || altura <= 0) {
        alert("Por favor, insira valores válidos e maiores que zero.");
        return;
    }

    // 4. CÁLCULO DO IMC
    // Multiplicamos a altura por ela mesma primeiro, depois dividimos o peso por esse resultado
    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(1);

    // 5. SELEÇÃO DE CLASSIFICAÇÃO E CORES (Atualizando os elementos visuais)
    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do Peso";
        divSketch.innerText = "🏃‍♂️";
        divSketch.style.color = "var(--info)";
        divResultado.style.color = "var(--info)";
    } else if (imc >= 18.5 && imc < 24.9) {
        classificacao = "Peso Saudável (Eutrofia)";
        divSketch.innerText = "💪";
        divSketch.style.color = "var(--success)";
        divResultado.style.color = "var(--success)";
    } else if (imc >= 25 && imc < 29.9) {
        classificacao = "Sobrepeso";
        divSketch.innerText = "🧍‍♂️";
        divSketch.style.color = "var(--accent)";
        divResultado.style.color = "var(--accent)";
    } else {
        classificacao = "Obesidade";
        divSketch.innerText = "⚠️";
        divSketch.style.color = "var(--accent2)";
        divResultado.style.color = "var(--accent2)";
    }

    // 6. RENDERIZAÇÃO DO TEXTO NA TELA
    divResultado.innerHTML = `
        <strong>Seu IMC é ${imcFormatado}</strong><br>
        <span>Classificação: ${classificacao}</span><br>
        <small style="color: var(--muted); display:block; margin-top: 5px;">
            Dados calculados para ${idade} anos.
        </small>
    `;

    console.log(`[Sucesso] IMC Calculado: ${imcFormatado} para idade: ${idade}`);
}
