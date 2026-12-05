'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"version.json": "74dc9aeabd152bdfde6b28b5c05b00e1",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/assets/images/Icon-app.png": "9a5865c546cee2f52bf6d8afda98ebc7",
"assets/assets/images/Icon-app.ico": "a81b14553a5666d598122042f4325dfc",
"assets/assets/icons/sca_reverse_scale.png": "c36872fd4b72024b96c6c6d0495717ac",
"assets/assets/icons/foolery_pass.png": "f76561979a71acd46bfc8a907758cb42",
"assets/assets/icons/daruma.png": "8a2a5b34fee07aa3ebe8ef3b2a702a55",
"assets/assets/icons/contrib.png": "8475e140ec2b127b82569f0bff40f22d",
"assets/assets/icons/picture_medium.png": "e504d0ccfde38ffb4b8bc88cca9248d7",
"assets/assets/icons/s_jade.png": "1c730b0c300193c6f03a83723e5aad49",
"assets/assets/icons/honor.png": "2d22bc9fced91db78bacd1589268b256",
"assets/assets/icons/daruma_shards.png": "a6fe576dd85788c50f99b78d379546c3",
"assets/assets/icons/picture_large.png": "20fbc171879b3ac18ed43293e58d86fa",
"assets/assets/icons/totem_pass.png": "7f5e275d005ffe338dabdf056dab164e",
"assets/assets/icons/sca_demon_souls.png": "11f838f219a38b7594ff8a3a7ee8f10c",
"assets/assets/icons/mystery_amulet.png": "7a720733227d7ae0c8727f7704bca8ae",
"assets/assets/icons/ap.png": "23d5dd18d6773322625862517365ee62",
"assets/assets/icons/picture_small.png": "4b6f77bac8d9fe418684634f0ab1c4aa",
"assets/assets/icons/gold.png": "8d64771d2b39380fc1b41048707ec654",
"assets/assets/icons/sca_picture_book.png": "cddf9e0f5c239ceb2fd256c9a926953f",
"assets/assets/icons/sca_orochi_scales.png": "c8d277c8afabfbc93802a8f4f27c3413",
"assets/assets/icons/ar_amulet.png": "552e604cb8a6e1181f9b500a4ce87b32",
"assets/assets/icons/jade.png": "833d85ca26502b1b57b1643094d1e73a",
"assets/assets/icons/medal.png": "c6e9535d8e76a2c8bc1bf88cbf91adb5",
"assets/assets/fonts/MiniPenXingshu.ttf": "5d5906b2a83c314f21610e8d973dd6f0",
"assets/assets/release.txt": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/Lato-Regular.ttf": "122dd68d69fe9587e062d20d9ff5de2a",
"assets/fonts/MaterialIcons-Regular.otf": "d42faef2f3d6ba2be70636cc668d029e",
"assets/AssetManifest.bin.json": "246e610acc7f869d93f00ee4f076d092",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Solid-900.otf": "5b8d20acec3e57711717f61417c1be44",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Free-Regular-400.otf": "b2703f18eee8303425a5342dba6958db",
"assets/packages/font_awesome_flutter/lib/fonts/Font-Awesome-7-Brands-Regular-400.otf": "1fcba7a59e49001aa1b4409a25d425b0",
"assets/FontManifest.json": "ce215c31be6ff6feecc7a64db981c8ec",
"assets/AssetManifest.bin": "f9aee8ca4534c8c5aa2268cafecaa3e0",
"assets/NOTICES": "6c901c5fee88ae2e3b3fa2e3a3b1b710",
"assets/AssetManifest.json": "02e8eedd4c04291cef75b0ebb048f01f",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"main.dart.js": "071cd078e3d9d81e5b72e02d01481f17",
"index.html": "ca76d0886881336938134c05b5d4db26",
"/": "ca76d0886881336938134c05b5d4db26",
"icons/Icon-maskable-192.png": "89444bdf402963fafc288370c0fcc134",
"icons/Icon-192.png": "89444bdf402963fafc288370c0fcc134",
"icons/Icon-maskable-512.png": "63ebea3c254c221c4856d4b37a222423",
"icons/Icon-512.png": "63ebea3c254c221c4856d4b37a222423",
"favicon.png": "6b3fdbe914b42c97cef495b53622ebdf",
"flutter_bootstrap.js": "7ec6cbc12998c1af53ab773f3dbd04ac",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"manifest.json": "2ef18b68a441118a8014495c1e2bf140"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
