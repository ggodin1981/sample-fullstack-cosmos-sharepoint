# StockOnHand2Cash – Sample Full-Stack Inventory App

This repository is a **sample work portfolio** for a Software Developer role using:

- **C# / .NET 8 Minimal API**
- **Azure Cosmos DB**
- **React + TypeScript (Vite)**
- **Cloudflare Worker proxy**
- **SharePoint / Office 365 integration (via Microsoft Graph SDK, stubbed)**

Author: **Gregorio Godin Jr. – Software Developer**

---

## 1. Solution Structure

```text
sample-fullstack-cosmos-sharepoint/
 ├── backend-api/                # .NET 8 Minimal API + Cosmos DB CRUD
 │    ├── Program.cs
 │    ├── Models/Product.cs
 │    ├── Services/ProductRepository.cs
 │    ├── Integrations/SharePointService.cs
 │    ├── SampleApp.Api.csproj
 │    └── appsettings.json
 │
 ├── frontend-dashboard/         # React + TypeScript inventory dashboard
 │    ├── index.html
 │    ├── vite.config.ts
 │    ├── tsconfig.json
 │    ├── package.json
 │    └── src/
 │         ├── main.tsx
 │         ├── App.tsx
 │         ├── styles.css
 │         └── components/
 │              ├── ProductForm.tsx
 │              └── ProductTable.tsx
 │
 └── cloudflare-worker/          # Edge proxy to Azure API
      └── worker.js
```

You can show this as a **demo project link or GitHub repository** in your application.

---

## 2. Backend – .NET 8 + Azure Cosmos DB

### 2.1. Prerequisites

- .NET 8 SDK
- Azure Cosmos DB account (Core SQL API) – or Azure Cosmos DB emulator
- (Optional) Azure AD app registration if you want to actually call SharePoint

### 2.2. Configuration

Edit `backend-api/appsettings.json`:

```json
"Cosmos": {
  "Endpoint": "https://YOUR-COSMOS-ACCOUNT.documents.azure.com:443/",
  "Key": "SET-YOUR-COSMOS-KEY",
  "DatabaseId": "SampleDemo",
  "ContainerId": "Products"
}
```

### 2.3. Run the API

```bash
cd backend-api
dotnet restore
dotnet run
```

By default it will listen on `https://localhost:5001` and expose:

- `GET /api/products` – list all products
- `GET /api/products/{id}` – get single product
- `POST /api/products` – create
- `PUT /api/products/{id}` – update
- `DELETE /api/products/{id}` – delete

Swagger UI is available at `/swagger`.

---

## 3. Frontend – React + TypeScript (Vite)

### 3.1. Prerequisites

- Node.js 18+
- npm or pnpm or yarn

### 3.2. Install & Run

```bash
cd frontend-dashboard
npm install
npm run dev
```

The development server runs on `http://localhost:5173`.

The `vite.config.ts` is already configured with a dev proxy:

```ts
server: {
  port: 5173,
  proxy: {
    "/api": {
      target: "https://localhost:5001",
      changeOrigin: true,
      secure: false
    }
  }
}
```

So any `/api/*` calls from the React app automatically go to your local .NET backend.

---

## 4. Cloudflare Worker – Edge Proxy

The `cloudflare-worker/worker.js` file is a simple example of routing `/api/*` calls from your Cloudflare domain to the Azure API:

```js
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = "https://your-api.azurewebsites.net" + url.pathname + url.search;
    return fetch(target, {
      method: request.method,
      headers: request.headers,
      body: request.body,
    });
  },
};
```

You can deploy it using `wrangler`:

```bash
cd cloudflare-worker
wrangler init
wrangler deploy
```

---

## 5. SharePoint / Office 365 Integration (Sample)

The file `backend-api/Integrations/SharePointService.cs` contains a **sample service** using `Microsoft.Graph`:

- Lists the top 10 files from a SharePoint document library.
- In a real project you would:
  - Configure an Azure AD app
  - Use `ClientSecretCredential` or `On-Behalf-Of` flow
  - Inject `GraphServiceClient` and call this service from an endpoint

This is enough to **demonstrate knowledge** of SharePoint / Office 365 integration for the job application.

---

## 6. How to Present This Project in Your Application

You can describe this project in a short paragraph:

> _“I built a sample full-stack inventory application using .NET 8 Minimal API with Azure Cosmos DB for CRUD operations, a React + TypeScript dashboard with a modern UI, a Cloudflare Worker used as an edge proxy to the Azure API, and a Microsoft Graph-based SharePoint integration service. This project showcases my experience with C#, Azure, React/TypeScript, Cloudflare, and Office 365/SharePoint.”_

You can also push this to GitHub and send the repository link as your **Sample Work**.