export default {
  fetch() {
    return Response.json({ error: "The Helpful ACE screen ordering service has closed." }, {
      status: 410,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }
    });
  }
};
