import worker from "./worker.js";

export default {
  fetch(request, env, ctx) {
    // Keep signed payment notifications for orders placed before closure.
    if (request.method === "POST" && new URL(request.url).pathname === "/api/stripe/webhook") {
      return worker.fetch(request, env, ctx);
    }

    return Response.json({ error: "The Helpful ACE screen ordering service has closed." }, {
      status: 410,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }
    });
  }
};
