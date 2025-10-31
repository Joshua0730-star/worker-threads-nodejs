// como usar varios hilos de proceso
// console.log(process); // NUMBER_OF_PROCESSORS, en variables de entorno para saber cuantos nucleos tienes
import { workerData, parentPort } from "worker_threads";

// parentPort: es una propiedad que muestra informacion sobre el proceso principal (hilo principal /padre)
// workerData: permite recibir datos del hilo principal

// console.log(parentPort);

const { thread_count } = workerData;

let total = 0;

for (let i = 0; i <= 20_000_000_000 / thread_count; i++) {
  total++;
}

parentPort.postMessage(total);
