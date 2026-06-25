
const inputRango=document.querySelector("#inputrango")
const rango=document.querySelector("#rango")
inputRango.addEventListener("input", () => (rango.textContent= inputRango.value))