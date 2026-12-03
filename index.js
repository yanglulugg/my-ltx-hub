export default {
  async fetch(request, env, ctx) {
    return new Response("Hello Worker!", {
      headers: { "Content-Type": "text/plain" }
    });
  }
}
