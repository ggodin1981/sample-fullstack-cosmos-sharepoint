export default {
  async fetch(request) {
    const url = new URL(request.url);

    // Forward all /api/* calls to the Azure-hosted backend
    const target = "https://your-api.azurewebsites.net" + url.pathname + url.search;

    return fetch(target, {
      method: request.method,
      headers: request.headers,
      body: request.body,
    });
  },
};