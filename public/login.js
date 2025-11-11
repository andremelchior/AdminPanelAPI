"use strict";

const API_URL = "http://localhost:3333/usuarios";

function database() {
    console.log("Banco gerenciado pela API.");
}

async function logar(event) {
    event.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#senha").value.trim();

    if (!email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Falha na conexão com a API");
        }

        const usuarios = await response.json();

        const usuario = usuarios.find(
            (u) => u.email === email && u.senha === senha
        );

        if (!usuario) {
            alert("E-mail ou senha incorretos!");
            return;
        }

        if (
            usuario.email === "admin@gmail.com" &&
            usuario.senha === "admin1234"
        ) {
            sessionStorage.setItem("admin", usuario.nome);
            window.location.href = "painel.html";
        } else {
            sessionStorage.setItem("usuario", usuario.nome);
            window.location.href = "home.html";
        }
    } catch (err) {
        console.error("Erro ao fazer login:", err);
        alert(
            "Erro ao conectar-se à API. Verifique se o servidor está rodando."
        );
    }
}

function logado() {
    const user = sessionStorage.getItem("usuario");
    if (user) {
        document.querySelector("#nome-usuario").textContent = user;
    }
}

document.addEventListener("DOMContentLoaded", async function () {
    const form = document.getElementById("loginForm");
    if (form) {
        form.addEventListener("submit", logar);
    }

    if (
        window.location.pathname.includes("login.html") ||
        window.location.pathname.includes("index.html")
    ) {
        const usuario = sessionStorage.getItem("usuario");
        const admin = sessionStorage.getItem("admin");

        if (usuario || admin) {
            const nome = usuario ?? admin;
            const main = document.querySelector("main") || document.body;

            document.getElementById("logoutBtn").onclick = () => {
                sessionStorage.clear();
                window.location.reload();
            };
        }
    }
});

document.addEventListener("DOMContentLoaded", () => {
    database();
});