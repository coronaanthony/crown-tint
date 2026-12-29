export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/hello") {
      return Response.json({ message: "Hello from Crown's backend" });
    }
    return new Response("Not found", { status: 404 });
  },
};