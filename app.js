const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let usuarios = [
    { id: 1, nombre: "Mario", email: "mario@uas.edu.mx", edad: 20, activo: true },
    { id: 2, nombre: "Oscar", email: "oscar@ejemplo.com", edad: 22, activo: false }
];

app.get('/usuarios', (req, res) => {
    res.status(200).json(usuarios);
});

app.post('/usuarios', (req, res) => {
    const { nombre, email, edad, activo } = req.body;

    if (!nombre || !email) {
        return res.status(400).json({ mensaje: "Nombre y email son obligatorios" });
    }

    const nuevoUsuario = {
        id: usuarios.length > 0 ? usuarios[usuarios.length - 1].id + 1 : 1,
        nombre,
        email,
        edad: edad || 0,
        activo: activo !== undefined ? activo : true
    };

    usuarios.push(nuevoUsuario);
    res.status(201).json(nuevoUsuario);
});

app.get('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (!usuario) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }
    res.status(200).json(usuario);
});

app.put('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = usuarios.findIndex(u => u.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    usuarios[indice] = { ...usuarios[indice], ...req.body, id }; 
    
    res.status(200).json(usuarios[indice]);
});

app.delete('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = usuarios.findIndex(u => u.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    usuarios.splice(indice, 1);
    res.status(200).json({ mensaje: "Usuario eliminado correctamente" });
});

app.listen(PORT, () => {
    console.log(`API de Usuarios UAS corriendo en http://localhost:${PORT}`);
});