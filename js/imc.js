class CalculadoraIMC {
    calcularIMC(peso, altura) {
        return peso / (altura * altura);
    }
    obtenerCategoria(imc) {
        if (imc < 18.5) return { cat: "Bajo peso"};
        if (imc < 24.9) return { cat: "Normal"};
        if (imc < 29.9) return { cat: "Sobrepeso"};
        return { cat: "Obesidad"};
    }
}

const imcCalc = new CalculadoraIMC();
document.getElementById("calcular").addEventListener("click", () => {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultadoElem = document.getElementById("resultado");

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoElem.textContent = "Ingresa valores válidos.";
        return;
    }

    const imc = imcCalc.calcularIMC(peso, altura).toFixed(2);
    const { cat, img } = imcCalc.obtenerCategoria(imc);
    resultadoElem.innerHTML = `Tu IMC es <b>${imc}</b> — Categoría: <b>${cat}</b>`;
});