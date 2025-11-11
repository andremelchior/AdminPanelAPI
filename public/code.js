"use strict";

const apiBase = "http://localhost:3333"; 

const openModal = () => {
    document.querySelector("#modal").classList.add("active");
};

const closeModal = () => {
    document.querySelector("#modal").classList.remove("active");
};

async function listarUsuarios() {
    try {
        const response = await fetch(`${apiBase}/usuarios`);
        if (!response.ok) throw new Error("Erro ao buscar usuários");

        const usuarios = await response.json();
        const tbody = document.querySelector("#tableUser tbody");
        tbody.innerHTML = "";

        usuarios.forEach((usuario) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${usuario.id}</td>
                <td>${usuario.nome}</td>
                <td>${usuario.email}</td>
                <td>${usuario.senha}</td>
                <td><button class="button red" onclick="deletarUsuario(${usuario.id})">Excluir</button></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        console.error("Erro ao listar usuários:", err);
    }
}

async function salvarUsuario() {
    const id = document.querySelector("#id").value.trim();
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#senha").value.trim();

    if (!id || !nome || !email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    const novoUsuario = { id: Number(id), nome, email, senha };

    try {
        const response = await fetch(`${apiBase}/usuarios`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(novoUsuario),
        });

        if (!response.ok) throw new Error("Erro ao salvar usuário");

        alert("Usuário salvo com sucesso!");
        closeModal();
        listarUsuarios();
        document.querySelector("#form").reset();
    } catch (err) {
        console.error("Erro ao salvar usuário:", err);
        alert("Erro ao salvar usuário. Veja o console.");
    }
}

async function deletarUsuario(id) {
    if (!confirm("Tem certeza que deseja excluir este usuário?")) return;

    try {
        const response = await fetch(`${apiBase}/usuarios/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) throw new Error("Erro ao excluir usuário");

        alert("Usuário excluído com sucesso!");
        listarUsuarios();
    } catch (err) {
        console.error("Erro ao excluir usuário:", err);
        alert("Erro ao excluir usuário. Veja o console.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    listarUsuarios();

    document
        .querySelector("#cadastrarUsuario")
        .addEventListener("click", openModal);
    document.querySelector("#modalClose").addEventListener("click", closeModal);
    document.querySelector("#cancelar").addEventListener("click", closeModal);
    document.querySelector("#salvar").addEventListener("click", (e) => {
        e.preventDefault();
        salvarUsuario();
    });
});
