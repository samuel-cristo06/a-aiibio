// Salvar usuário
function cadastrar() {
    const email = document.getElementById("cadEmail").value;
    const senha = document.getElementById("cadSenha").value;

    if (!email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    localStorage.setItem("userEmail", email);
    localStorage.setItem("userSenha", senha);

    alert("Cadastro realizado com sucesso!");
    window.location.href = "index.html";
}

// Login
function logar() {
    const email = document.getElementById("logEmail").value;
    const senha = document.getElementById("logSenha").value;

    const emailSalvo = localStorage.getItem("userEmail");
    const senhaSalva = localStorage.getItem("userSenha");

    if (email === emailSalvo && senha === senhaSalva) {
        localStorage.setItem("logado", "true");
        window.location.href = "home.html";
    } else {
        alert("Credenciais incorretas!");
    }
}

// Verificar login
function verificarLogin() {
    if (localStorage.getItem("logado") !== "true") {
        window.location.href = "index.html";
    }
}

// Logout
function logout() {
    localStorage.setItem("logado", "false");
    window.location.href = "index.html";
}