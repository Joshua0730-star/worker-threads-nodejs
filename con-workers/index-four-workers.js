import express from "express";

import { Worker } from "worker_threads";

const PORT = 3000;

const app = express();

// declaramos cuantos hilos vamos a usar

const THREAD_COUNT = 4;

// funcion que se encarga de crear los workers adicionales

const createWorker = () => {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./four-workers.js", {
      workerData: {
        thread_count: THREAD_COUNT,
      },
    });

    worker.on("message", (data) => {
      resolve(data);
    });

    worker.on("error", (err) => {
      reject(err);
    });
  });
};

app.get("/no-bloqueante", (req, res) => {
  res.status(200).send("estas en la pagina no bloqueante");
});

app.get("/bloqueante", async (req, res) => {
  try {
    const workerPromises = []; // <-- array de promesas

    // iteramos sobre el numero de hilos

    for (let i = 0; i < THREAD_COUNT; i++) {
      workerPromises.push(createWorker());
    }

    const resultData = await Promise.all(workerPromises); // hacemos las promesas en paralelo

    const total_count =
      resultData[0] + resultData[1] + resultData[2] + resultData[3];

    return res.send(`El resultado es: `, total_count);
  } catch (e) {
    console.error(e);
  }
});

app.listen(PORT, () => {
  console.log(`server running on http://localhost:${PORT}`);
});
