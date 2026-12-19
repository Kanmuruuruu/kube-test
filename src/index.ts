// Numéro de version injecté au build, "dev" en local
const VERSION = process.env.APP_VERSION ?? "dev";
// Le message à modifier pour tester le déploiement
const MESSAGE = "Bonjour depuis mon Pi (Bun) !";
const port = Number(process.env.PORT ?? 3000);

// Bun.serve démarre un serveur HTTP, sans import nécessaire
const server = Bun.serve({
    port,
    fetch(req) {
        const { pathname } = new URL(req.url);
        // Route de santé pour les sondes Kubernetes
        if (pathname === "/health") return new Response("ok");
        // Page principale
        return new Response(
            `<h1>${MESSAGE}</h1>` +
                `<p>Version : ${VERSION.slice(0, 7)}</p>` +
                `<p>Pod : ${process.env.HOSTNAME}</p>` +
                `<p>Heure : ${new Date().toISOString()}</p>`,
            { headers: { "Content-Type": "text/html; charset=utf-8" } },
        );
    },
});

console.log(`Écoute sur le port ${server.port}`);

// Kubernetes envoie SIGTERM à l'arrêt : on ferme proprement
process.on("SIGTERM", () => {
    server.stop();
    process.exit(0);
});
