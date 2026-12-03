// Send www.psychedelicretreats.com.au to the bare domain with a permanent redirect,
// so search engines only ever see one host. Path and query string are kept.
export const onRequest: PagesFunction = async ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname.startsWith('www.')) {
    url.hostname = url.hostname.slice(4);
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return next();
};
