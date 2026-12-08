export default {
  fetch() {
    return new Response("The Helpful ACE screen ordering service has closed. For an existing order, please contact the store where you ordered.\n", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex"
      }
    });
  }
};
