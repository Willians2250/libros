const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 🔌 Conexión a MySQL
const db = mysql.createConnection({
  host: '127.0.0.1:3306',
  user: 'root',         // tu usuario MySQL
  password: '',         // tu contraseña (si la tienes)
  database: 'libros'  // nombre de tu base de datos
});

//ruta  para guardar los datos del formulario

app.post('/api/persona', (req, res)=> {
    const{
        idPerson,
        firstName,
        lastName,
        phone,
        email,
        whatsapp,
        address, 
        province
    } = req.body;

    const sql=`
    INSERT INTO personal
    (id_persona, nombres, apellidos, telefono, correo, whatsapp, direccion, provincia)
    VALUES(?,?,?,?,?,?,?,?)`;

    db.query(
        sql, [idPerson,firstName,lastName,
            phone,email,whatsapp,address,province],
            (err, result)=> {
                if(err){
                console.error('Error al insertar los datos', err);
                res.status(500).json({message:'Error al guardar los datos'});
            }else {
                res.status(200).json({message:'Datos guardados correctamente'});
            }
});
});

//ruta para libro

app.post('/api/libro',(req,res)=>{
    const{
        idBook,
        nameBook,
        category,
        authors,
        edition,
        publicationYear
    }=req.body;

const sql = `
    INSERT INTO datolibro 
    (id_libro, nombre, categoria, autores, edicion, anio_publicacion)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(sql,[idBook,nameBook,category,authors,edition,publicationYear], (err,result)=>{
    if(err){
console.error('Error al insertar datos del libro', err);
res.status(500).json({message:'Error al guardar datos del libro'});
    }else{
        res.status(200).json ({message:'Datos guardados correctamennte'});
    }
  })
});


//iniciar servidor
app.listen(3306,()=>{
    console.log('Servidor corriendo en 127.0.0.1:3306');
})