const express = require("express");
const mysql = require("mysql2");
const methodOverride = require("method-override");

const app = express();
const PORT = 3000;

app.use(methodOverride("_method"));
app.set("view engine", "ejs");	
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

const conexion = mysql.createConnection({
	host: "localhost",
	user: "admin", // <- Cambiar el usuario con el que configuren al iniciar Heidisql (Por default es root)
	password: "admin", // <- Poner la contraseña del usuario con el que iniciarion Heidisql (Por default se deja en blanco), si al iniciar Heidisql no deja con la contraseña en blanco es porque alguna aplicacion o alguna configuracion cambio la contraseña
	database: "db_usuarios", //<- Poner el nombre de la base de datos que crearon
});

app.get("/", (req, res) => {
	const sql = "SELECT * FROM tb_tabla";
	conexion.query(sql, (error, results) => {
		if (error) throw error;
		// console.log("Datos recibidos de la DB:", results);
		res.render("formulario", { users: results });
	});
});

app.post("/validar", (req, res) => {
	const {nombre, correo, pass} = req.body;
	const sql = "INSERT INTO tb_tabla (name, email, password) VALUES (?, ?, ?)";

	const values = [nombre, correo,pass]

	conexion.query(sql, values,(error, results) => {
		if (error) throw error;
		res.send("Usuario Registrado!");
	});
});

app.post("/eliminar/:id", (req,res) => {
	const id = req.params.id;
	const sql = "DELETE FROM tb_tabla WHERE id = ?"
	conexion.query(sql, [id] ,(error,results) =>{
		if(error) throw error;
		res.redirect("/");
	})
})

app.put("/actualizar/:id", (req, res) => {
  const id = req.params.id;
  const { name, email, password } = req.body;
  const sql = "UPDATE tb_tabla SET name = ?, email = ?, password = ? WHERE id = ?";
	
  conexion.query(sql, [name, email, password, id], (error, results) => {
    if (error) throw error;
    res.redirect("/"); // regresa a la tabla
  });
});

app.get("/editar/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM tb_tabla WHERE id = ?";

  conexion.query(sql, [id], (error, results) => {
    if (error) throw error;
    res.render("editar", { user: results[0] });
  });
});


app.listen(PORT, () => {
	console.log(`Server On: http://localhost:${PORT}`);
});
