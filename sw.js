self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', () => {
  // 구글 시트 실시간 동기화를 위해 네트워크 요청을 그대로 통과
});
