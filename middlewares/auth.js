import { Usuario } from "../models/usuario.js";

function sinSesion(req, res) {
  if (req.accepts(["html", "json"]) === "json" || req.xhr) {
    return res
      .status(401)
      .json({ success: false, message: "Tenés que iniciar sesión." });
  }
  return res.redirect("/login");
}

export async function authMiddleware(req, res, next) {
  const sessionUser = req.session.usuario;
  if (!sessionUser) {
    return sinSesion(req, res);
  }

  try {
    const user = await Usuario.findByPk(Number(sessionUser.id), {
      attributes: ["id", "username", "foto_de_perfil", "rol", "estado"],
    });


    if (!user) {
      return req.session.destroy(() => sinSesion(req, res));
    }

    if (!user.estado) {
      return req.session.destroy(() =>
        res.status(403).render("error", { mensaje: "Tu cuenta fue suspendida" }),
      );
    }

    res.locals.usuario = {
      id: user.id,
      username: user.username,
      perfilPicture: user.foto_de_perfil,
      rol: user.rol,
    };
    next();
  } catch (error) {
    console.error("Error al autenticar usuario", error);
    return res.status(500).render("error", { mensaje: "Error en el servidor" });
  }
}