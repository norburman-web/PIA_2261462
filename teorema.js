document.getElementById("formulario").addEventListener("submit", function(e){
e.preventDefault();

const a=parseFloat(document.getElementById("catetoA").value);
const b = parseFloat(document.getElementById("catetoB").value);

if(a<=0 || b<=0){
document.getElementById("resultado").innerHTML="Los catetos deben ser numeros positivos.";
return;
}

const c=Math.sqrt(Math.pow(a,2)+ Math.pow(b,2));

document.getElementById("resultado").innerHTML = `
<p>La hipotenusa es: <strong>${c.toFixed(2)}</strong></p>
`;
});