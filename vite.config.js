import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import symfonyPlugin from "vite-plugin-symfony";
import { resolve } from "path";

export default defineConfig({
    plugins: [
        vue(),
        symfonyPlugin()
    ],
    server: {
        host: "0.0.0.0",
        port: 5173,
        strictPort: true,
        origin: "http://localhost:5173",
        hmr: {
            host: "localhost",
            port: 5173,
        },
    },
    build: {
        rollupOptions: {
            input: {
                app: "./assets/app.js",
            },
        },
    },

    resolve: {
        alias: {
            '@': resolve('./node_modules'),
        }
    }
});
