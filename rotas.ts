import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { App } from "./app.dao.ts";

const rota = express();
const porta: number = 3000;
rota.use(express.json());
rota.use(express.urlencoded({ extended: true }));
rota.use(express.static("public"));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

rota.use(express.static(path.join(__dirname, "public")));
rota.use(
    "/axios",
    express.static(path.join(__dirname, "node_modules", "axios", "dist"))
);

const rootDirectory = path.join(__dirname, "public");

rota.get("/", (req, res) => {
    res.sendFile("index.html", { root: rootDirectory });
});

rota.get("/home", (req, res) => {
    res.sendFile("home.html", { root: rootDirectory });
});

rota.get("/painel", (req, res) => {
    res.sendFile("painel.html", { root: rootDirectory });
});


const gravar = (req: any, res: any) => {
    const crud = new App();

    let nomeRecebido = req.query.nome;
    let emailRecebido = req.query.email;
    let senhaRecebida = req.query.senha;

    crud.InsertQuery(nomeRecebido, emailRecebido, senhaRecebida);
};

rota.get("/inserir", gravar);

rota.listen(porta, () => {
    console.log(`http://localhost:${porta}`);
});