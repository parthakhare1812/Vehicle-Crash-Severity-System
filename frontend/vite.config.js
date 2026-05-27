import { defineConfig } from "vite";

import react from "@vitejs/plugin-react";

import path from "path";

import { fileURLToPath } from "url";


// =====================================================
// FIX __dirname
// =====================================================

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);


// =====================================================
// VITE CONFIG
// =====================================================

export default defineConfig({

    plugins: [

        react()
    ],


    // =================================================
    // PATH ALIASES
    // =================================================

    resolve: {

        alias: {

            "@": path.resolve(
                __dirname,
                "./src"
            ),

            "@components": path.resolve(
                __dirname,
                "./src/components"
            ),

            "@pages": path.resolve(
                __dirname,
                "./src/pages"
            ),

            "@services": path.resolve(
                __dirname,
                "./src/services"
            ),

            "@assets": path.resolve(
                __dirname,
                "./src/assets"
            ),

            "@utils": path.resolve(
                __dirname,
                "./src/utils"
            )
        }
    },


    // =================================================
    // SERVER
    // =================================================

    server: {

        host: "0.0.0.0",

        port: 5173,

        open: true,

        hmr: {

            overlay: true
        },

        proxy: {

            "/api": {

                target:
                    "http://127.0.0.1:8000",

                changeOrigin: true,

                secure: false
            },

            "/ws": {

                target:
                    "ws://127.0.0.1:8000",

                ws: true,

                changeOrigin: true
            }
        }
    },


    // =================================================
    // BUILD
    // =================================================

    build: {

        outDir: "dist",

        sourcemap: false,

        minify: "esbuild",

        chunkSizeWarningLimit: 1500
    },


    // =================================================
    // CSS
    // =================================================

    css: {

        devSourcemap: true
    },


    // =================================================
    // OPTIMIZATION
    // =================================================

    optimizeDeps: {

        include: [

            "react",
            "react-dom",
            "react-router-dom",
            "framer-motion",
            "lucide-react",
            "recharts",
            "axios",
            "react-toastify"
        ]
    }
});