# 🎬 MovieCatalog App - Plataforma de Gestión de Películas

🌐 **Languages / Idiomas:**
Español | [English](README.md)

¡Bienvenido al repositorio de **MovieCatalog**! Este es un proyecto de desarrollo Full Stack diseñado para gestionar un catálogo de películas de forma interactiva y dinámica. 

Este proyecto fue desarrollado como parte de los proyectos de formación en desarrollo web, demostrando habilidades en el diseño de arquitectura cliente-servidor (Full Stack), modularización del código y persistencia de datos.

---

## 👥 Resumen

### ¿Qué hace esta aplicación?
MovieCatalog es una aplicación web interactiva que te permite:
1. **Ver un catálogo de películas:** Explora una cartelera con imágenes, títulos, años de lanzamiento, directores, géneros y calificaciones.
2. **Agregar nuevas películas:** A través de un formulario interactivo fácil de usar, puedes ingresar los detalles de tus películas favoritas (incluyendo su poster mediante un enlace web) y guardarlas directamente en la cartelera del sistema.

### ¿Cómo funciona detrás de escena?
Cuando abres la aplicación, el sitio web (Frontend) le pide al servidor (Backend) la lista de películas guardadas. El servidor busca esa lista en una base de datos segura y la devuelve. Cuando agregas una película nueva, el formulario verifica que no falten datos o que no haya errores (por ejemplo, que el año sea válido), envía los datos al servidor y este los guarda permanentemente en la base de datos.

---

## 🛠️ Arquitectura y Aspectos Técnicos

Este desarrollo sigue las mejores prácticas de la industria con un enfoque modular, desacoplado y orientado al patrón **MVC (Modelo-Vista-Controlador)** en el backend, y empaquetamiento optimizado en el frontend.

### Estructura General del Proyecto
```text
PM2-jphormiga87/
├── back/                 # Servidor de Node.js + Express + Mongoose
│   ├── src/
│   │   ├── config/       # Conexión a la base de datos (MongoDB)
│   │   ├── controllers/  # Controladores (procesamiento de peticiones HTTP)
│   │   ├── middlewares/  # Validaciones e intermediarios
│   │   ├── Models/       # Esquemas de Mongoose
│   │   ├── routes/       # Definición de rutas del API
│   │   └── services/     # Lógica de negocio e interacción con BD
│   └── index.js          # Punto de entrada del backend
│
├── front/                # Cliente (HTML, CSS y Vanilla JS)
│   ├── pages/            # Vistas adicionales (ej: Formulario de agregar película)
│   ├── public/           # Archivos bundle generados por Webpack
│   ├── scripts/          # Módulos Javascript y lógica de cliente
│   ├── styles/           # Archivos CSS independientes
│   └── webpack.config.js # Configuración de Webpack para el empaquetado de assets
│
└── challenge-testing/    # Módulo de pruebas unitarias independiente con Jest
    ├── index.js          # Lógica del Carrito de Compras a testear
    └── tests/            # Suite de pruebas unitarias
```

### Stack Tecnológico

| Capa | Tecnología | Descripción |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Javascript (ES6) | Interfaz responsiva y modularizada. |
| **Bundling (Front)** | Webpack & Webpack CLI | Empaquetado modular para optimización del cliente y soporte de sintaxis CommonJS. |
| **Peticiones HTTP** | Axios | Manejo asíncrono y robusto de llamadas al API REST. |
| **Backend** | Node.js & Express.js | Creación del servidor HTTP y API REST. |
| **Base de Datos** | MongoDB & Mongoose | Persistencia de datos mediante Base de Datos NoSQL y modelado de esquemas. |
| **Variables de Entorno**| Dotenv | Configuración limpia para credenciales sensibles (`MONGO_URI`). |
| **Herramientas de Dev**| Nodemon & Live-server | Recarga automática durante la etapa de desarrollo. |
| **Testing** | Jest | Entorno de pruebas unitarias para módulos de JS. |

### Decisiones de Diseño y Patrones Implementados
- **Estructura Modular en Backend:** Desacoplamiento total mediante la separación de Rutas ➡️ Controladores ➡️ Servicios ➡️ Modelos. Esto facilita el mantenimiento, escalabilidad y la inyección de dependencias o reemplazo del ODM en el futuro.
- **Validaciones en Frontend (Client-side):** El módulo `validateForm.js` asegura que los datos se validen exhaustivamente en el cliente antes de consumir recursos de red. Se validan formatos de duración (`Xh Ymin`), rangos de años reales, límites decimales en el rating y URLs de pósteres estructuradas correctamente.
- **Bundling de Múltiples Entradas (Webpack):** Configuración de múltiples puntos de entrada (`home` y `addMovie`) para generar bundles específicos en producción, mejorando el tiempo de carga de las páginas individuales al evitar descargar código innecesario.
- **Testing Unitario Aislado:** La sección `challenge-testing` demuestra la capacidad de diseñar e implementar pruebas unitarias utilizando **Jest** para verificar la lógica de cálculo de totales, adición de productos y cálculo de descuentos con manejo estricto de excepciones.

---

## ⚡ Instalación y Ejecución

Sigue estos pasos para poner en marcha el proyecto localmente.

### Prerrequisitos
- Tener instalado [Node.js](https://nodejs.org/) (versión 16 o superior recomendada).
- Una base de datos [MongoDB](https://www.mongodb.com/) (local o una instancia en la nube como MongoDB Atlas).

---

### 1. Configuración del Servidor (Backend)

1. Navega al directorio del backend:
   ```bash
   cd back
   ```
2. Instala las dependencias necesarias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno. Crea un archivo `.env` en la raíz de la carpeta `back` con el siguiente contenido:
   ```env
   PORT=3000
   MONGO_URI=tu_cadena_de_conexion_a_mongodb
   ```
4. Inicia el servidor en modo desarrollo (usando Nodemon):
   ```bash
   npm start
   ```
   *El backend estará escuchando peticiones en `http://localhost:3000`.*

---

### 2. Configuración de la Interfaz (Frontend)

1. Navega al directorio del frontend:
   ```bash
   cd ../front
   ```
2. Instala las dependencias para el bundling y servidor de desarrollo:
   ```bash
   npm install
   ```
3. Compila los bundles de Javascript mediante Webpack y arranca el servidor local:
   ```bash
   npm run dev
   ```
   *El script compilará el código y abrirá automáticamente tu navegador apuntando a la aplicación (usualmente en `http://localhost:8080`).*

---

### 3. Ejecución de Pruebas Unitarias

1. Navega a la carpeta de testing:
   ```bash
   cd ../challenge-testing
   ```
2. Instala Jest y las dependencias asociadas:
   ```bash
   npm install
   ```
3. Ejecuta los tests unitarios:
   ```bash
   npm test
   ```

---

## 🌟 Puntos Fuertes del Proyecto
- **Persistencia Segura:** Integración completa con MongoDB Atlas para que la cartelera de películas mantenga el estado incluso después de apagar el servidor.
- **Limpieza de Código:** Uso consistente de funciones asíncronas (`async/await`) y manejo estructurado de errores (`try/catch`).
- **Seguridad y Modularidad:** Separación de credenciales sensibles del código fuente mediante el uso de variables de entorno con `dotenv`.
