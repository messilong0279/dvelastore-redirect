addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const url = new URL(request.url);
  if (url.hostname === 'dvlastore.shop') {
    // Redirect tất cả request đến spgo.io (HTTPS)
    return Response.redirect('https://spgo.io' + url.pathname + url.search, 301);
  }
  // Nếu không khớp domain, trả 404
  return new Response('Not found', { status: 404 });
}
