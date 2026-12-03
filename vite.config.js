// import react from "@vitejs/plugin-react";
// import { defineConfig } from "vite";

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   base: "/Tarea Js Ejercicios/",
// });
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  base: "/Tarea_react_Ejercicios/", // Rutas relativas para que funcione en cualquier carpeta o GitHub Pages
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        ejercicio1: resolve(__dirname, "js_ejercicio_1.html"),
        ejercicio2: resolve(__dirname, "js_ejercicio_2.html"),
        ejercicio3: resolve(__dirname, "js_ejercicio_3.html"),
        ejercicio4: resolve(__dirname, "js_ejercicio_4.html"),
        ejercicio5: resolve(__dirname, "js_ejercicio_5.html"),
        ejercicio6: resolve(__dirname, "js_ejercicio_6.html"),
        ejercicio7: resolve(__dirname, "js_ejercicio_7.html"),
        ejercicio8: resolve(__dirname, "js_ejercicio_8.html"),
        ejercicio9: resolve(__dirname, "js_ejercicio_9.html"),
      },
    },
  },
});
