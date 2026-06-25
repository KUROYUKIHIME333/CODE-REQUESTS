import express from "express";
import type { Request, Response } from "express";
import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Gestion des chemins statiques avec les modules ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Structure stricte attendue pour le colis réseau du terminal graphique
interface ProxyPackage {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: string | object | null;
}

// Activation des protocoles de sécurité et parsing
app.use(cors());
app.use(express.json());
app.use(express.text({ type: "*/*" }));

const rootDir = __dirname.includes("dist")
  ? path.join(__dirname, "..")
  : __dirname;

app.use(express.static(path.join(rootDir, "public")));

// ROUTE D'ANCRAGE POUR LA RACINE
app.get("/", (req: Request, res: Response) => {
  res.sendFile(path.join(rootDir, "public", "index.html"));
});

// ROUTE PROXY (ANTI-CORS)
app.post(
  "/api/proxy",
  async (req: Request<{}, {}, ProxyPackage>, res: Response): Promise<any> => {
    const { url, method, headers, body } = req.body;

    if (!url) {
      return res.status(400).json({ error: "Flux d'URL cible manquant." });
    }

    // Nettoyage des headers système pour contourner les restrictions d'hôte
    const cleanHeaders: Record<string, any> = { ...headers };
    delete cleanHeaders["host"];
    delete cleanHeaders["origin"];
    delete cleanHeaders["referer"];

    const startTime = Date.now();

    try {
      // Config requête sortante par le Supercalculateur
      const config: AxiosRequestConfig = {
        url: url,
        method: method || "GET",
        headers: cleanHeaders,
        timeout: 600000, // Timeout de 10minutes pour les requêtes longues
        validateStatus: () => true, // Empêche Axios de crash sur les codes 400 et 500
      };

      // Injection des données body si la méthode le permet
      if (body && config.method !== "GET" && config.method !== "HEAD") {
        if (typeof body === "string") {
          try {
            config.data = JSON.parse(body);
          } catch {
            config.data = body;
          }
        } else {
          config.data = body;
        }
      }

      // Requête externe (Court-circuit du CORS applicatif)
      const apiResponse: AxiosResponse = await axios(config);
      const latency = Date.now() - startTime;

      // Renvoi à l'interface graphique
      return res.json({
        status: apiResponse.status,
        statusText: apiResponse.statusText,
        latency: `${latency} ms`,
        headers: apiResponse.headers,
        data: apiResponse.data,
      });
    } catch (error: any) {
      const latency = Date.now() - startTime;
      return res.status(500).json({
        status: 500,
        statusText: "SUPER-CALCULATEUR REQUÊTE ERREUR",
        latency: `${latency} ms`,
        data: `Échec de routage serveur : ${error.message}\nVérifiez que l'URL cible existe et est accessible.`,
      });
    }
  }
);

// Lancement serveur
app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`[LYOKO SUPERCOMPUTER] : ONLINE (SERVER.TS MODE)`);
  console.log(`[ACCÈS TERMINAL]      : http://localhost:${PORT}`);
  console.log(`[STATUT ANTI-CORS]    : OPÉRATIONNEL`);
  console.log(`===================================================`);
});
