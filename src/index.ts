
const hostname = process.env.HOSTNAME ?? "unknown";
const version = "2.0.0";

let requests = 0;

Bun.serve({
  port: 3000,

  fetch(req) {
    requests++;

    if (new URL(req.url).pathname === "/health") {
      return Response.json({ status: "ok", hostname });
    }

    return new Response(`
      <!DOCTYPE html>
      <html lang="fr">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Kubernetes Inspector</title>
        <style>
          * { box-sizing: border-box; }
          body {
            margin: 0;
            min-height: 100vh;
            background: #090e1b;
            color: #e2e8f0;
            font-family: system-ui, sans-serif;
            display: grid;
            place-items: center;
          }
          main { width: min(600px, 90%); }
          h1 { font-size: 2rem; }
          .card {
            background: #151e30;
            border: 1px solid #29364d;
            border-radius: 16px;
            padding: 24px;
            margin: 16px 0;
          }
          .label { color: #94a3b8; font-size: .85rem; }
          .value { font-size: 1.3rem; font-weight: 700; margin-top: 8px; }
          .green { color: #4ade80; }
          button {
            width: 100%;
            padding: 14px;
            border: 0;
            border-radius: 10px;
            background: #6366f1;
            color: white;
            font-size: 1rem;
            cursor: pointer;
          }
          button:hover { background: #818cf8; }
        </style>
      </head>
      <body>
        <main>
          <p class="green">● SYSTEM ONLINE</p>
          <h1>Kubernetes Inspector</h1>
          <p>Découvre quelle instance répond à tes requêtes.</p>

          <div class="card">
            <div class="label">POD ACTUEL</div>
            <div class="value green">${hostname}</div>
          </div>

          <div class="card">
            <div class="label">APPLICATION VERSION</div>
            <div class="value">v${version}</div>
          </div>

          <div class="card">
            <div class="label">REQUÊTES REÇUES PAR CE POD</div>
            <div class="value">${requests}</div>
          </div>

          <div class="card">
            <div class="label">HEURE DU SERVEUR</div>
            <div class="value">${new Date().toLocaleString("fr-FR")}</div>
          </div>

          <button onclick="location.reload()">Tester une autre instance ↻</button>
        </main>
      </body>
      </html>
    `, {
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
  }
});

console.log(`Inspector running on port 3000 - ${hostname}`);
