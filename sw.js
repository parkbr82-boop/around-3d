// 홈 화면 앱(PWA)을 잠시 뺐다. 이미 깔린 서비스워커가 이 파일로 바뀌면 저장해 둔 것을 지우고 스스로 해제한다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
