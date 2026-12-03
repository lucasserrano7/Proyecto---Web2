import express from "express";
import { Usuario } from "../models/usuario.js";
import { publicacion } from "../models/publicacion.js";
import { Imagen } from "../models/Imagen.js";
import { Comentarios } from "../models/comentarios.js";
import bcrypt from "bcrypt";

const RegYLogin = express.Router();


RegYLogin.get("/login", (req, res) => {
  res.render("iniciosSesion");
});

RegYLogin.post("/login", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const contrasenia = String(req.body.contrasenia || "");

  if(!email || !contrasenia){
    return res.status(400).json({success: false, error: "Completa el Email y la Contraseña." });
  }
  try {


    const usuario = await Usuario.findOne({ where: { email } });
    const estaOk = usuario && (await bcrypt.compare(contrasenia, String(usuario.password)));
    if(!estaOk){
      return res.status(401).json({success: false, error: "Email o contraseña incorrectos." });
    }
     if(usuario.estado === false){
      return res.status(403).json({success: false,  error: "Usuario bloqueado." });
    }
    
    req.session.usuario={
      id: usuario.id,
      username: usuario.username,
      rol: usuario.rol,
    };
    res.json({success: true, 
      message: 'Autenticacion existosa'});


  } catch (error) {
    console.error("Error en el proceso de login:", error);
    return res
      .status(500)
      .json({ error: "Error interno del servidor.", success: false });
  }
});

// registrarse
RegYLogin.get("/registro", (req, res) => {
  res.render("registrarse");
});

// recibir registro
RegYLogin.post("/registro", async (req, res) => {
  try {
    const { usuario, contrasenia } = req.body

    const email = String(req.body.email || "").trim().toLowerCase();
    if (usuario.trim().length < 3 || usuario.trim().length > 30) {
      return res.status(400).json({ success: false, error: "El nombre de usuario debe tener entre 3 y 30 caracteres" });
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, error: "El email no es válido" });
    }
    if(typeof contrasenia !== "string" || contrasenia.length < 8) {
      return res.status(400).json({ success: false, error: "La contraseña debe tener al menos de 8 caracteres" });
    }
    const ofertas = req.body.ofertas === "on";
    const claveEncriptada = await bcrypt.hash(contrasenia, 10);
    const creado = await Usuario.crearUsuario(
      usuario,
      claveEncriptada,
      email,
      ofertas,
    );
    if (creado) {
      res.status(201).json({ success: true, message: "Üsuario creado con exito"});
    } else {
      res.status(400).json({success: false, error:  "Usuario o Email ya en uso" })
    }
  } catch (error) {
    res.status(500).json({ success: false, error: "Error interno del servidor" });
  }
});

RegYLogin.get("/welcome", (req, res) => {
  res.render("welcome");
});

RegYLogin.get("/revisarEmail", async (req, res) => {
  const { email } = req.query;
  const respuesta = await Usuario.revisarEmail(email);
  res.json({ respuesta });
});

RegYLogin.get("/revisarUsuario", async (req, res) => {
  const { usuario } = req.query;
  const respuesta = await Usuario.revisarUsuario(usuario);
  res.json({ respuesta });
});


export default RegYLogin;
