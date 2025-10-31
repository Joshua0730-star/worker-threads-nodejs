// como usar varios hilos de proceso
// console.log(process); // NUMBER_OF_PROCESSORS, en variables de entorno para saber cuantos nucleos tienes

import express from "express";

const PORT = 3000;

const app = express();

app.get("/no-bloqueante", (req, res) => {
  res.status(200).send("estas en la pagina no bloqueante");
});

app.get("/bloqueante", (req, res) => {
  let total = 0;

  for (let i = 0; i <= 20_000_000_000; i++) {
    total++;
  }

  res.status(200).send(total);
});

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
