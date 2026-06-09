const express = require("express");

const app = express();
const PORT = 3001;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hola Mundo");
});

app.get("/api/hello", (req, res) => {
  res.json({
    message: "Hola Mundo",
    status: "Servidor Express funcionando correctamente",
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Express ejecutándose en http://localhost:${PORT}`);
});
