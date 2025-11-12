class ConvertidorDivisas {
    constructor() {
        this.tasas = {
            MXN: { USD: 0.058, EUR: 0.053, JPY: 9.0, MXN: 1 },
            USD: { MXN: 17.2, EUR: 0.91, JPY: 155, USD: 1 },
            EUR: { MXN: 18.7, USD: 1.1, JPY: 170, EUR: 1 },
            JPY: { MXN: 0.11, USD: 0.0065, EUR: 0.0059, JPY: 1 }
        };
    }
    convertir(cantidad, origen, destino) {
        return cantidad * this.tasas[origen][destino];
    }
}

const convertidor = new ConvertidorDivisas();
document.getElementById("convertir").addEventListener("click", () => {
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const origen = document.getElementById("monedaOrigen").value;
    const destino = document.getElementById("monedaDestino").value;
    const resultadoElem = document.getElementById("resultado");

    if (isNaN(cantidad) || cantidad <= 0) {
        resultadoElem.textContent = "Ingresa una cantidad válida.";
        return;
    }
    const resultado = convertidor.convertir(cantidad, origen, destino).toFixed(2);
        resultadoElem.innerHTML = `Resultado: ${resultado} ${destino}`;
});