# 🧵 Uso Eficiente de `worker_threads` en Node.js

## 🚀 Introducción

Node.js está diseñado con un modelo **single-threaded**, lo que significa que por defecto utiliza **un solo hilo de ejecución**.  
Esto funciona de maravilla para tareas de I/O (entradas/salidas), pero puede convertirse en un cuello de botella cuando se trata de **operaciones CPU-intensivas** como cálculos matemáticos complejos, procesamiento de imágenes o cifrado.

Para solucionar esto, Node.js introduce el módulo **`worker_threads`**, que permite **crear hilos adicionales** y ejecutar tareas en paralelo, aprovechando al máximo los núcleos del procesador.

---

## 🧩 ¿Qué es `worker_threads`?

El módulo `worker_threads` permite crear **hilos ligeros** (workers) dentro del mismo proceso de Node.js.  
Cada worker tiene su propio **event loop**, **contexto de ejecución** y **memoria aislada**, aunque puede comunicarse con el hilo principal mediante **mensajes**.

En resumen:

- ✅ Ideal para tareas que consumen mucha CPU.
- ⚡ No bloquea el hilo principal (main thread).
- 🔄 Comunicación basada en `postMessage` y `on('message')`.

---

## 📦 Instalación

El módulo `worker_threads` está disponible **nativamente** desde **Node.js v12** en adelante.  
No necesitas instalar nada adicional:

```bash
node -v   # Verifica tu versión (debe ser >= 12)
```
