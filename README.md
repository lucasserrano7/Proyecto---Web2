<div align="center">

# FOTAZA 2
### Red social de fotografías

*Plataforma colaborativa para compartir, descubrir y proteger fotografías*

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14%2B-4169E1?logo=postgresql&logoColor=white)
![Pug](https://img.shields.io/badge/Pug-3.x-A86454?logo=pug&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue)

**Producción:**

</div>

---

## Contenido

1. [Descripción del proyecto](#descripción-del-proyecto)
2. [Requisitos previos](#requisitos-previos)
3. [Instalación y configuración](#instalación-y-configuración)
4. [Scripts disponibles](#scripts-disponibles)
5. [Usuarios de prueba](#usuarios-de-prueba)
6. [Funcionalidades](#funcionalidades)
7. [Decisiones de diseño](#decisiones-de-diseño)
8. [Base de datos](#base-de-datos)
9. [Estructura del proyecto](#estructura-del-proyecto)
10. [Endpoints](#endpoints)
11. [Seguridad](#seguridad)
12. [Informe de problemas y soluciones](#informe-de-problemas-y-soluciones)
13. [Tecnologías utilizadas](#tecnologías-utilizadas)

---

## Descripción del proyecto

**FOTAZA 2** es una aplicación web diseñada como trabajo integrador de la asignatura **Programación Web II**. Es una red social especializada en fotografía que permite a los usuarios:

- Publicar fotografías con licencia por imagen (con o sin copyright) y marca de agua personalizada
- Buscar contenido con un motor de búsqueda de filtros combinables
- Valorar y comentar publicaciones
- Seguir a otros fotógrafos y ver sus publicaciones
- Recibir notificaciones de lo que pasa con su contenido
- Contactar a los autores por mensajería privada con el botón "Me interesa"
- Guardar publicaciones en colecciones personales
- Moderar el contenido mediante denuncias y un rol validador


---

## Requisitos previos

Antes de instalar FOTAZA 2, asegurate de tener:

- [Node.js](https://nodejs.org) **v20 o superior**
- [PostgreSQL](https://www.postgresql.org/download/) **14 o superior**, corriendo en tu máquina
- **npm** (incluido con Node.js)
- [Git](https://git-scm.com/downloads)

Verificá la instalación:

```bash
node --version     # v20 o superior
npm --version
psql --version     # PostgreSQL 14 o superior
git --version
```

---

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/lucasserrano7/Proyecto---Web2.git
cd Proyecto---Web2
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar las variables de entorno

Copiá el archivo de ejemplo y completalo con tus datos:

```bash
cp .env.example .env        # en Windows: copy .env.example .env
```

Contenido del `.env`:

```env
# Puerto donde se ejecuta la aplicación
PORT=3000

# Entorno
NODE_ENV=development

# Clave para firmar las sesiones (usar una larga y aleatoria)
SESSION_KEY=cambiar_por_una_clave_larga_y_aleatoria

# Base de datos PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password_de_postgres
DB_NAME=fotaza2_db
DB_SSL=false
```

| Variable | Descripción |
|---|---|
| `PORT` | Puerto de la aplicación (3000 por defecto) |
| `NODE_ENV` | `development` en local, `production` en el servidor |
| `SESSION_KEY` | Clave para firmar las sesiones |
| `DB_HOST` / `DB_PORT` | Dirección de PostgreSQL (**no confundir `DB_PORT` con `PORT`**) |
| `DB_USER` / `DB_PASSWORD` | Credenciales de PostgreSQL |
| `DB_NAME` | Nombre de la base de datos (se crea sola) |
| `DB_SSL` | `true` si la base remota exige SSL |

 Para generar una clave de sesión segura:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

### 4. Inicializar la base de datos

```bash
npm run db:init
```

Este comando, **sin necesidad de crear nada a mano**:

- Crea la base de datos si no existe
- Crea todas las tablas, relaciones y restricciones
- Agrega las restricciones `CHECK` y la tabla de sesiones
- Carga los datos de ejemplo y los usuarios de prueba de todos los roles

>  **`db:init` borra y recrea todas las tablas** (`sync({ force: true })`). Usalo solo para inicializar. Si falta `DB_PASSWORD`, el script se detiene con un mensaje claro.

### 5. Iniciar la aplicación

```bash
npm start
```

### Acceso

Una vez iniciada, abrí en el navegador:

**http://localhost:3000**

### Alternativa: restaurar desde el backup SQL

En la raíz del repositorio está `fotaza2_backup.sql`, con la estructura y los datos de prueba:

```bash
createdb -U postgres fotaza2_db
psql -U postgres -d fotaza2_db -f fotaza2_backup.sql
npm start
```

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia la aplicación (`app.js`) |
| `npm run dev` | Inicia en modo desarrollo con recarga automática (`nodemon`) |
| `npm run db:init` | Crea la base, las tablas y los datos de prueba (**destructivo**) |
| `npm run css` | Recompila `public/css/styles.css` con Tailwind (solo si se editan las vistas) |

---

## Usuarios de prueba

Todos usan la contraseña **`Fotaza123!`**

| Email | Usuario | Rol | Para qué sirve |
|---|---|---|---|
| `validador@fotaza.com` | validador | **Validador** | Panel de moderación en `/validador/validar` |
| `autor@fotaza.com` | autor | Usuario | Autor de "Atardecer en la montaña" y "Retrato en estudio" (con copyright) |
| `ana@fotaza.com` | ana | Usuario | Tiene colecciones, sigue a otros usuarios y valoró publicaciones |
| `beto@fotaza.com` | beto | Usuario | Autor de "Ciudad de noche" |
| `carla@fotaza.com` | carla | Usuario | Autora de "Flores de primavera" (comentarios cerrados) |
| `dario@fotaza.com` | dario | Usuario | Autor de "Foto polémica" (4 denuncias) |
| `suspendido@fotaza.com` | suspendido | Usuario **inactivo** | Cuenta dada de baja: el login es rechazado |

### Qué probar con cada usuario

- **Anónimo (sin sesión):** solo ve publicaciones sin copyright. "Retrato en estudio" no aparece en el inicio, el buscador ni los perfiles.
- **`validador@fotaza.com`:** en `/validador/validar` aparece "Foto polémica" (4 denuncias de usuarios distintos). "Publicación dudosa" tiene solo 2 y todavía no aparece. Se puede **dar de baja** o **desestimar**.
- **`autor@fotaza.com`:** en `/comentarios/denuncias` ve el comentario de spam denunciado y puede borrarlo o descartar las denuncias. En "Atardecer en la montaña", la segunda foto tiene los comentarios cerrados.
- **`ana@fotaza.com`:** colección "Paisajes" con 2 publicaciones; en `/siguiendo` ve las publicaciones de quienes sigue.
- **`suspendido@fotaza.com`:** al iniciar sesión devuelve "Usuario bloqueado".

Para probar la suspensión automática: con el validador, dar de baja 3 publicaciones del mismo autor (cada una necesita denuncias de 4 usuarios distintos).

---

## Funcionalidades

### Sistema de autenticación
- Registro, inicio y cierre de sesión con sesiones persistentes
- Contraseñas cifradas con **bcrypt**
- Validación de email y usuario únicos
- Solo los usuarios registrados pueden interactuar (publicar, comentar, valorar, denunciar, seguir...)
- Los anónimos solo ven contenido sin copyright
- Una cuenta con **3 publicaciones dadas de baja** pasa a inactiva

### Gestor de contenidos
- Publicaciones con título (3 a 50 caracteres), descripción opcional, **una o más imágenes** y **una o más etiquetas**
- **Licencia por imagen:** con o sin copyright. Si tiene copyright se aplica una **marca de agua** con el texto que elija el autor (grande, en diagonal, semitransparente y centrada)
- **Valoraciones** de 1 a 5, una sola vez por usuario y nunca del autor, con promedio y cantidad de votos
- **Comentarios:** el autor puede cerrarlos **por imagen**; los ya publicados siguen visibles
- **Denuncia de comentarios:** el autor las ve en `/comentarios/denuncias` y puede borrar el comentario o descartar las denuncias
- **Denuncia de imágenes:** requiere motivo y descripción. Una publicación denunciada no se puede editar ni borrar

### Moderación
- Una imagen con **más de 3 denuncias de usuarios distintos** pasa a la lista de trabajo del validador
- El validador puede **dar de baja** la publicación o **desestimar** las denuncias
- A la tercera publicación dada de baja, la cuenta del autor queda inactiva

### Motor de búsqueda (`/explorar`)
Búsqueda por texto, etiqueta o general, combinable con:
- Autor
- Rango de fechas
- Licencia (con o sin copyright)
- Valoración mínima
- Votos mínimos
- Orden: más recientes, mejor valoradas o más votadas

### Seguimiento de usuarios
- Seguir y dejar de seguir
- Contador de seguidores y de seguidos en cada perfil
- No se puede seguir a uno mismo ni dos veces al mismo usuario
- Sección **"Siguiendo"** (`/siguiendo`) con las publicaciones de los usuarios seguidos

### Notificaciones (`/notis`)
- Se generan cuando alguien **comenta**, **valora**, marca **"Me interesa"** o **empieza a seguirte**
- Indican el tipo de evento, el usuario que lo generó y la fecha
- Se pueden marcar como leídas

### "Me interesa" y mensajería privada
- El botón "Me interesa" notifica al autor y abre una conversación privada entre ambos
- El autor puede abrir el perfil del interesado desde el chat

### Colecciones y favoritos
- Colecciones personales **privadas**
- Una colección contiene varias publicaciones y no admite la misma publicación dos veces

---

## Decisiones de diseño

### Criterio para la página de inicio

Las publicaciones se ordenan con un puntaje que combina calidad, cantidad de votos y azar:

```
puntaje = ((votos × promedio + 3 × 3) / (votos + 3)) × 0.7
        + log10(votos + 1) × 0.3
        + aleatorio(0 a 0.5)
```

- El primer término "achica" el promedio de las publicaciones con pocos votos: un solo voto de 5 no supera a una publicación con muchos votos de 4,5.
- El segundo término premia la cantidad de votos.
- El componente aleatorio **mezcla** las publicaciones de puntaje parecido, así las no destacadas también aparecen y el inicio no muestra siempre el mismo orden.

### Regla de denuncias

Una imagen pasa a revisión cuando acumula denuncias de **más de 3 usuarios distintos**. La base garantiza que un usuario no pueda denunciar dos veces la misma imagen (índice único `(UsuarioId, ImagenId)`). La publicación sigue visible hasta que el validador decida.

### Datos derivados

`imagenes.promedio` guarda el promedio de valoraciones ya calculado para no recalcularlo en cada listado. Se actualiza cada vez que alguien valora.

### Imágenes

Se almacenan en la base (`BYTEA`) y se sirven por separado desde `/imagen/:id`, con caché del navegador. Las páginas pesan pocos KB y la ruta aplica las mismas reglas de visibilidad (copyright y publicaciones dadas de baja).

---

## Base de datos

Modelo relacional en PostgreSQL con claves primarias y foráneas, restricciones y valores por defecto.

**Tablas:** `usuarios`, `publicaciones`, `imagenes`, `etiquetas` (+ `etiquetas_publicacion`), `comentarios`, `valoraciones`, `seguidores`, `notificaciones`, `colecciones` (+ `colecciones_publicaciones`), `denuncias_imagen`, `denuncias_comentarios`, `meInteresa`, `mensajes` y `Sessions`.

| Restricción | Dónde |
|---|---|
| `UNIQUE (UsuarioId, ImagenId)` | `valoraciones`: una valoración por usuario e imagen |
| `CHECK (puntaje BETWEEN 1 AND 5)` | `valoraciones` |
| `UNIQUE (seguidor_id, seguido_id)` | `seguidores`: no se sigue dos veces |
| `CHECK (seguidor_id <> seguido_id)` | `seguidores`: no se puede seguir a uno mismo |
| `UNIQUE (UsuarioId, ImagenId)` | `denuncias_imagen`: no se denuncia dos veces |
| `UNIQUE (coleccion_id, publicacion_id)` | `colecciones_publicaciones` |
| `UNIQUE` en `email` y `username` | `usuarios` |
| Índices en claves foráneas de consulta frecuente | `publicaciones`, `imagenes`, `comentarios`, `valoraciones`, `notificaciones` |

---

## Estructura del proyecto

```
Proyecto---Web2/
 ┣ app.js               Configuración de Express, sesiones y rutas
 ┣ init-db.js           Crea la base, tablas, restricciones y carga el seed
 ┣ seed.js              Datos de prueba (usuarios de todos los roles, denuncias...)
 ┣ fotaza2_backup.sql   Copia de seguridad (estructura + datos de prueba)
 ┣ controller/          Rutas y lógica de cada módulo
 ┣ models/              Modelos de Sequelize y asociaciones
 ┣ middlewares/         Autenticación y verificación de rol
 ┣ views/               Plantillas Pug (con mixins reutilizables)
 ┗ public/              JS del cliente y CSS compilado
```

---

## Endpoints

La columna **Auth** indica si requiere sesión. Los errores devuelven un JSON con `message` (o `error`) y el código HTTP correspondiente.

### Autenticación y cuenta

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/login` | No | Pantalla de inicio de sesión |
| POST | `/login` | No | Inicia sesión. Body: `email`, `contrasenia` |
| GET | `/registro` | No | Pantalla de registro |
| POST | `/registro` | No | Crea la cuenta. Body: `usuario`, `email`, `contrasenia` |
| GET | `/revisarEmail?email=` | No | Indica si el email ya está en uso |
| GET | `/revisarUsuario?usuario=` | No | Indica si el usuario ya está en uso |
| GET | `/logout` | Sí | Cierra la sesión |
| GET | `/profile` | Sí | Redirige al perfil propio |
| GET | `/user/:id` | No | Perfil público de un usuario |
| POST | `/user/editar` | Sí | Cambia usuario o foto de perfil (`multipart`) |

### Publicaciones e imágenes

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/index` | No | Inicio, ordenado con el criterio de diseño |
| GET | `/siguiendo` | Sí | Publicaciones de los usuarios que sigo |
| GET | `/p/:id` | No* | Detalle de una publicación (*según copyright y estado) |
| POST | `/p` | Sí | Crea una publicación. Body JSON: `title`, `descripcion`, `comments_allowed`, `etiquetas[]`, `img[]` (`src`, `copyright`, `marca`) |
| POST | `/p/:id/editar_publicacion` | Sí (autor) | Edita título y descripción. Bloqueado si fue denunciada |
| POST | `/p/:id/borrar_publicacion` | Sí (autor) | Borrado lógico. Bloqueado si fue denunciada |
| GET | `/imagen/:id` | No* | Devuelve la imagen (*mismas reglas de visibilidad) |
| POST | `/imagen/:id/cerrar_comentarios` | Sí (autor) | Cierra los comentarios de una imagen |
| GET | `/explorar` | No | Buscador. Parámetros: `keyword`, `modo` (`todo`/`texto`/`etiqueta`), `autor`, `desde`, `hasta`, `licencia`, `minPromedio`, `minVotos`, `orden` |
| POST | `/valoraciones` | Sí | Valora una imagen. Body: `puntaje` (1 a 5), `imagenId` |

### Comentarios y denuncias

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | `/comentarios/new` | Sí | Comenta una imagen. Body: `ImagenId`, `texto` |
| GET | `/comentarios/imagen/:id` | Sí | Lista los comentarios de una imagen |
| POST | `/comentarios/denunciar/:id` | Sí | Denuncia un comentario. Body: `motivo`, `description` |
| GET | `/comentarios/denuncias` | Sí (autor) | Comentarios denunciados en mis publicaciones |
| POST | `/comentarios/borrar/:id` | Sí (autor) | Borra un comentario denunciado |
| POST | `/comentarios/descartar/:id` | Sí (autor) | Descarta las denuncias de un comentario |
| POST | `/denunciar/imagen/:id` | Sí | Denuncia una imagen. Body: `motivo`, `descripcion` |

### Validador (rol `validador`)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/validador/validar` | Publicaciones con más de 3 denuncias de usuarios distintos |
| POST | `/validador/rechazar/:imagenId` | Desestima las denuncias de la imagen |
| POST | `/validador/baja/:imagenId` | Da de baja la publicación y suma una baja al autor (a las 3, inactiva la cuenta) |
| GET | `/validador/comentarios` | Comentarios denunciados |
| POST | `/validador/comentarios/rechazar/:id` | Desestima las denuncias de un comentario |
| POST | `/validador/comentarios/baja/:id` | Borra un comentario denunciado |

### Seguidores, notificaciones y mensajería

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | `/seguidores/seguir` | Sí | Alterna seguir / dejar de seguir a un usuario |
| GET | `/notis` | Sí | Lista las notificaciones propias |
| POST | `/notis/:id/leer` | Sí | Marca una notificación como leída |
| POST | `/me-interesa/:publicacionId` | Sí | Marca interés, crea la conversación y notifica al autor |
| GET | `/me-interesa/conversaciones` | Sí | Lista de conversaciones |
| GET | `/me-interesa/chat/:id` | Sí (participantes) | Abre una conversación |
| POST | `/me-interesa/chat/:id/enviar` | Sí (participantes) | Envía un mensaje. Body: `texto` |

### Colecciones

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/colecciones` | Sí | Mis colecciones |
| POST | `/colecciones/crear` | Sí | Crea una colección. Body: `titulo`, `categoria` |
| GET | `/colecciones/:id` | Sí (dueño) | Detalle de una colección |
| DELETE | `/colecciones/:id` | Sí (dueño) | Elimina una colección |
| POST | `/colecciones/toggle-publicacion` | Sí | Agrega o quita una publicación. Body: `coleccionId`, `publicacionId` |
| GET | `/colecciones/mis-colecciones` | Sí | Mis colecciones en JSON |
| GET | `/colecciones/para-guardar/:publicacionId` | Sí | Mis colecciones indicando en cuáles ya está la publicación |

---

## Seguridad

- Contraseñas cifradas con **bcrypt** (costo 10)
- Sesiones guardadas en la base, con cookie `httpOnly`, `sameSite=lax` y `secure` en producción
- Consultas parametrizadas mediante **Sequelize** (sin SQL concatenado con datos de usuario)
- Los permisos se verifican en el servidor: nadie edita, borra ni ve recursos de otro usuario; el panel del validador exige ese rol
- Las cuentas inactivas no pueden iniciar sesión
- El contenido con copyright no se sirve a anónimos, tampoco desde `/imagen/:id`
- Las publicaciones dadas de baja solo las ven su autor y los validadores

**Limitaciones conocidas:** no hay token CSRF (se confía en `sameSite=lax`), no hay paginación en los listados y no hay tests automatizados.

---

## Informe de problemas y soluciones

| # | Problema | Solución |
|---|---|---|
| 1 | `npm run db:init` decía "inicializada correctamente" pero no creaba nada (solo probaba la conexión) | Se reescribió: crea la base si no existe, sincroniza los modelos, agrega los `CHECK`, crea la tabla de sesiones y carga el seed |
| 2 | La conexión a la BD estaba escrita en el código y no usaba el `.env`; por un nombre de variable mal escrito caía en la base `postgres` | `models/config.js` lee `DB_*` del `.env`, con valores por defecto y un mensaje claro si falta la contraseña |
| 3 | Las denuncias ocultaban la publicación al llegar a 3, y así desaparecía justo de la lista del validador | Se redefinió el flujo: se denuncia la **imagen** (`denuncias_imagen`), la publicación sigue visible y el validador decide entre baja o desestimación |
| 4 | Las publicaciones con copyright se filtraban a anónimos por el buscador, los perfiles y las colecciones | El mismo filtro de visibilidad (`estado`, `eliminada`, `tieneCopy`) en todas las consultas y en `/imagen/:id` |
| 5 | La notificación de comentarios nunca llegaba al autor (la consulta no traía su `UsuarioId`) | Se agregó el atributo faltante a la consulta |
| 6 | La licencia y la marca de agua estaban a nivel de publicación, no de imagen | Cada imagen guarda `copyright`, `marcaAgua` y `texto_personalizado`; la marca se aplica solo a las que la piden |
| 7 | La marca de agua era chica y quedaba en una esquina | Se dibuja en una capa aparte, se agranda, se rota y se centra con transparencia |
| 8 | Cerrar comentarios ocultaba los ya publicados y afectaba a toda la publicación | El cierre es por imagen y la vista sigue mostrando los comentarios existentes |
| 9 | El autor no podía ver ni borrar las denuncias de sus comentarios | Se agregó `/comentarios/denuncias`, reutilizando la vista del validador |
| 10 | Las páginas tardaban mucho: cada foto se convertía a base64 y se incrustaba en el HTML | Las fotos se sirven desde `/imagen/:id` con caché del navegador |
| 11 | La página esperaba ~13 segundos al CDN de Tailwind | Tailwind se compila a `public/css/styles.css` y se elimina el CDN |
| 12 | Las publicaciones nuevas no aparecían: `eliminada` se guardaba como `NULL` y `NULL = false` es falso en SQL | `estado` y `eliminada` son `NOT NULL` con valor por defecto |
| 13 | `authMiddleware` respondía 200 con HTML de login a quien no tenía sesión | Responde 401 en JSON para las APIs y redirige al login en la navegación |
| 14 | Las valoraciones fallaban con error 500 por un campo mal nombrado | Se corrigió el campo (`puntaje`) y se validó el rango en el servidor |
| 15 | El feed "Siguiendo" salía vacío: se leía el id del seguidor en lugar del del seguido | Se usa `seguido_id` |
| 16 | `seguidores` tenía una restricción sobre columnas sin uso y permitía seguirse a uno mismo | Índice único `(seguidor_id, seguido_id)` y `CHECK` contra el auto-seguimiento |
| 17 | Los usuarios de prueba documentados no existían en la base | Se creó un seed con un usuario por rol y se documentan las credenciales reales |

---

## Tecnologías utilizadas

| Tecnología | Versión | Propósito |
|---|---|---|
| Node.js | 20+ | Entorno de ejecución |
| Express | 5.2+ | Framework web |
| Pug | 3.0+ | Motor de plantillas (SSR) |
| PostgreSQL | 14+ | Base de datos |
| Sequelize | 6.37+ | ORM |
| bcrypt | 6.0+ | Cifrado de contraseñas |
| express-session | 1.19+ | Sesiones |
| connect-session-sequelize | 8.0+ | Almacén de sesiones en la base |
| Jimp | 0.22+ | Marca de agua en las imágenes |
| Sharp | 0.35+ | Procesamiento de la foto de perfil |
| Multer | 2.x | Subida de archivos |
| Tailwind CSS | 4.3+ | Estilos |

---

<div align="center">

Trabajo integrador · **Programación Web II** · Desarrollador de Software

</div>
