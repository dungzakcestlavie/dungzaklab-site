'use strict';

const script = new URL(self.location.href);
const base = new URL('./', script);
const privateSite = 'dungzak-collector-private-qa.jubilantclematis4.chatgpt.site';
const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
const privateScope = base.protocol === 'https:' && base.hostname === privateSite && base.pathname === '/';
const collectorScope = base.pathname === '/collector/' &&
  (base.protocol === 'https:' || isLoopback);
const expectedScope = self.registration.scope === base.href;

if ((privateScope || collectorScope) && expectedScope) {
  self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET' || event.request.mode !== 'navigate') return;
    const destination = new URL(event.request.url);
    if (destination.origin !== base.origin || !destination.pathname.startsWith(base.pathname)) return;
    const route = destination.pathname.slice(base.pathname.length);
    if (route !== '' && route !== 'index.html' && !/^(?:p|w|c)\/[a-f0-9]{32}\/?$/.test(route)) return;
    event.respondWith(fetch(event.request, {cache: 'no-store'}));
  });
}
