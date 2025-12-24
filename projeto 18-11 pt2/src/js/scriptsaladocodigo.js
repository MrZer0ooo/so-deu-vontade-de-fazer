const body = document.body;
const loginBox = document.querySelector(".login-box");
const loginButton = document.querySelectorAll(".login-button");
const h1 = document.querySelector("h1")[0];
const inputs = document.querySelectorAll(".input");

function switchTheme() {
  body.classList.toggle("dark-mode");
  loginBox.classList.toggle("dark-mode");
  h1.classList.toggle("dark-mode");
  inputs.forEach((input) => input.classList.toggle("dark-mode"));
  h2.classList.toggle("dark-mode");
  loginButton.classList.toggle("dark-mode");
};

function validacaoUsuario()  {
 // const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;
  if ( senha === "GUISSYLÂNDIA") {
    alert("Parabéns meu anjo, você concluiu seus desafios, espero que goste do resultado <3");
    location.href = "https://lovepanda.com.br/presente/guissylandia"; // Redireciona para a página principal
  } else {
    alert("Senha incorreta.");
  }
}
