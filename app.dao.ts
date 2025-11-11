import { connection } from "./bd.ts";

interface IUsuario {
    nome: string;
    email: string;
    senha: string;
}

export class App {
    async executeSearchQuey() {
        /** @type {import("mysql2/promise").Connection} */
        let conn;
        try {
            conn = await connection();
            let sql = "select * from usuarios";

            //const [rows] = await conn.execute(sql)
            const [rows] = await conn.query(sql);

            console.log("Registro: total de tuplas", rows);

            return rows;
        } catch (error) {
            console.error("Não encontrado");
            throw error;
        } finally {
            if (conn) {
                conn.end();
            }
        }
    }

    async SearchQueyById(id: number) {
        /** @type {import("mysql2/promise").Connection} */
        let conn;
        try {
            conn = await connection();
            let sql = "select * from usuarios where id = ?";

            const [rows] = await conn.query(sql, id);

            console.log("Registro: total de tuplas", rows);

            return rows;
        } catch (error) {
            console.error("Não encontrado");
            throw error;
        } finally {
            if (conn) {
                conn.end();
            }
        }
    }

    async InsertQuery(valor1: string, valor2: string, valor3: string) {
        /** @type {import("mysql2/promise").Connection} */
        let conn;

        try {
            conn = await connection();
            let sql = "INSERT INTO usuarios SET ? ";
            let myname = valor1;
            let mymail = valor2;
            let mypass = valor3;

            let dd = { nome: myname, email: mymail, senha: mypass };

            const [rows]: any = await conn.query(sql, dd);

            console.log("Inserção bem-sucedida!");
            console.log(`Linhas afetadas: ${rows.affectedRows}`);
        } catch (error) {
            console.error("Não encontrado");
            throw error;
        } finally {
            if (conn) {
                conn.end();
            }
        }
    }

    async UpdatetQuey(id: number, nome: string, email: string, senha: string) {
        /** @type {import("mysql2/promise").Connection} */
        let conn;
        try {
            conn = await connection();

            let dadosParaAtualizar: Partial<IUsuario> = {};
            if (nome) dadosParaAtualizar.nome = nome;
            if (email) dadosParaAtualizar.email = email;
            if (senha) dadosParaAtualizar.email = senha;

            if (Object.keys(dadosParaAtualizar).length === 0) {
                console.log("Nenhum dado fornecido para atualização.");
                return { affectedRows: 0 };
            }

            let sql = "UPDATE usuarios SET ? WHERE id = ?";

            const [result]: any = await conn.query(sql, [dadosParaAtualizar, id]);

            console.log("Alteração bem-sucedida!");
            console.log(`Linhas afetadas: ${result.affectedRows}`);

            return result;
        } catch (error) {
            console.error("Erro ao atualizar registro:", error);
            throw error;
        } finally {
            if (conn) {
                conn.end();
            }
        }
    }

    async DeletetQuey(id: number) {
        /** @type {import("mysql2/promise").Connection} */
        let conn;
        try {
            conn = await connection();
            let sql = "delete from usuarios where id = ?";
            let ids = id;

            const [rows]: any = await conn.query(sql, ids);

            console.log("Remoção bem-sucedida!");
            console.log(`Linhas afetadas: ${rows.affectedRows}`);
        } catch (error) {
            console.error("Não encontrado");
            throw error;
        } finally {
            if (conn) {
                conn.end();
            }
        }
    }
}

//const myapp = new App()

//myapp.executeSearchQuey()

//myapp.SearchQueyById(3)

//myapp.InsertQuey()

//myapp.UpdatetQuey()

//myapp.DeletetQuey(5)