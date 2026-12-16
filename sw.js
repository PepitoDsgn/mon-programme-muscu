/* Service worker : permet à l'appli de fonctionner hors-ligne. */
var CACHE = 'muscu-v3';
var FILES = ['./app.js', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './img/Barbell_Hip_Thrust/0.jpg', './img/Barbell_Hip_Thrust/1.jpg', './img/Cable_Crunch/0.jpg', './img/Cable_Crunch/1.jpg', './img/Calf_Press/0.jpg', './img/Calf_Press/1.jpg', './img/Close-Grip_Front_Lat_Pulldown/0.jpg', './img/Close-Grip_Front_Lat_Pulldown/1.jpg', './img/Dumbbell_Step_Ups/0.jpg', './img/Dumbbell_Step_Ups/1.jpg', './img/Face_Pull/0.jpg', './img/Face_Pull/1.jpg', './img/Hack_Squat/0.jpg', './img/Hack_Squat/1.jpg', './img/Leg_Extensions/0.jpg', './img/Leg_Extensions/1.jpg', './img/Leg_Press/0.jpg', './img/Leg_Press/1.jpg', './img/Leverage_Chest_Press/0.jpg', './img/Leverage_Chest_Press/1.jpg', './img/Leverage_Incline_Chest_Press/0.jpg', './img/Leverage_Incline_Chest_Press/1.jpg', './img/Leverage_Iso_Row/0.jpg', './img/Leverage_Iso_Row/1.jpg', './img/Leverage_Shoulder_Press/0.jpg', './img/Leverage_Shoulder_Press/1.jpg', './img/Lying_Leg_Curls/0.jpg', './img/Lying_Leg_Curls/1.jpg', './img/Machine_Bicep_Curl/0.jpg', './img/Machine_Bicep_Curl/1.jpg', './img/Plank/0.jpg', './img/Plank/1.jpg', './img/Reverse_Crunch/0.jpg', './img/Reverse_Crunch/1.jpg', './img/Seated_Cable_Rows/0.jpg', './img/Seated_Cable_Rows/1.jpg', './img/Seated_Leg_Curl/0.jpg', './img/Seated_Leg_Curl/1.jpg', './img/Side_Lateral_Raise/0.jpg', './img/Side_Lateral_Raise/1.jpg', './img/Thigh_Abductor/0.jpg', './img/Thigh_Abductor/1.jpg', './img/Thigh_Adductor/0.jpg', './img/Thigh_Adductor/1.jpg', './img/Triceps_Pushdown/0.jpg', './img/Triceps_Pushdown/1.jpg', './img/Wide-Grip_Lat_Pulldown/0.jpg', './img/Wide-Grip_Lat_Pulldown/1.jpg', './img/Dumbbell_Lying_Pronation/0.jpg', './img/Dumbbell_Lying_Pronation/1.jpg', './img/Dumbbell_Lying_Supination/0.jpg', './img/Dumbbell_Lying_Supination/1.jpg', './img/Farmers_Walk/0.jpg', './img/Farmers_Walk/1.jpg', './img/Hammer_Curls/0.jpg', './img/Hammer_Curls/1.jpg', './img/Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl/0.jpg', './img/Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl/1.jpg', './img/Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl/0.jpg', './img/Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl/1.jpg', './food.js', './index.html', './manifest.webmanifest', './program.js', './style.css'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* Réponse immédiate depuis le cache, mise à jour en arrière-plan. */
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    var net = fetch(e.request).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
