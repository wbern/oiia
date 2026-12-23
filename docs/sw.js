// Keeps the game on the device, so that it installs like an app and starts without a connection.
// tools/site.py fills in the three lists. Every file but the page is named after its contents,
// so a kept copy never gets old.
const PACK = "game-9409de7938a3.pck";
const FILES = ["game-9409de7938a3.pck", "cat.webp", "engine-1da60dc2f6c9.audio.position.worklet.js", "engine-1da60dc2f6c9.audio.worklet.js", "engine-1da60dc2f6c9.js", "engine-1da60dc2f6c9.wasm", "favicon.ico", "font.ttf", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "icon.png", "manifest.json"];
const SONGS = ["songs/01246d55f426.dat", "songs/01375fbc4a0a.dat", "songs/02ed6c772f6b.dat", "songs/041259e9c4c4.dat", "songs/04352352d8c9.dat", "songs/063e15002fea.dat", "songs/06fc65bcde1b.dat", "songs/079e79ac8815.dat", "songs/089c208f9d41.dat", "songs/097dc686dbcd.dat", "songs/0c604c56468d.dat", "songs/0d8682e285be.dat", "songs/0f6b1bdfaad3.dat", "songs/0fb8cd10efcb.dat", "songs/10cc3a96e39d.dat", "songs/12fe96a9918d.dat", "songs/13343b817ab3.dat", "songs/15fa563f7a09.dat", "songs/183d53b3c037.dat", "songs/1851a9f83d12.dat", "songs/18d03897375d.dat", "songs/19c7f8df7858.dat", "songs/1a7afd4bc1d0.dat", "songs/1b281e116b29.dat", "songs/2063bb3af410.dat", "songs/2093ad8e8a8f.dat", "songs/23108fb68501.dat", "songs/243701cd0567.dat", "songs/244a8b0109e9.dat", "songs/2461f8e049d0.dat", "songs/2496c7e4d20a.dat", "songs/26850adeab6f.dat", "songs/2720f2291db8.dat", "songs/275252a3ef7f.dat", "songs/2768db4dcd85.dat", "songs/28edb9ae6f8a.dat", "songs/2af9121fe440.dat", "songs/2b681972ba29.dat", "songs/2b80ffe4f1b5.dat", "songs/2c5bbded3849.dat", "songs/2d2314cc748c.dat", "songs/30d8dbfb9881.dat", "songs/30dc35742526.dat", "songs/30fe4f088b74.dat", "songs/310c619b4f22.dat", "songs/315e4bc43734.dat", "songs/32c7661053c8.dat", "songs/335c82cb07bf.dat", "songs/3388aedba3ec.dat", "songs/362acad31fd5.dat", "songs/36ca44213990.dat", "songs/374392f1246a.dat", "songs/37f0047d36e6.dat", "songs/3b5894249d05.dat", "songs/3cd553077f55.dat", "songs/3e1ae0cf61c9.dat", "songs/40053f349c01.dat", "songs/4139d761d746.dat", "songs/41bb8aba5932.dat", "songs/42f5d9df8617.dat", "songs/441740b1558d.dat", "songs/44b5c3b9d1a5.dat", "songs/456b9519ab9c.dat", "songs/473029e9ca3d.dat", "songs/47c9195e370e.dat", "songs/47df26662729.dat", "songs/4801c7fc5c96.dat", "songs/488a32d84572.dat", "songs/49025d85707a.dat", "songs/4a79f9e972aa.dat", "songs/4d06d798eefb.dat", "songs/4d421c2d88c7.dat", "songs/4d72a569152e.dat", "songs/4db4e2699eb1.dat", "songs/4f9a35289d37.dat", "songs/4fa183caa573.dat", "songs/501cae0ea523.dat", "songs/51e8d903d2ee.dat", "songs/51f277e3cd31.dat", "songs/52410df87511.dat", "songs/534588fd70d6.dat", "songs/5391f9d90465.dat", "songs/5403f5a34a27.dat", "songs/556dc5fdcb2c.dat", "songs/578f312d4dd4.dat", "songs/57eb1583ff8c.dat", "songs/5c8badfbc757.dat", "songs/5d10e54e00e0.dat", "songs/5fac93c29042.dat", "songs/62619b130b26.dat", "songs/6336427af804.dat", "songs/633ae5a93152.dat", "songs/634b58a7879c.dat", "songs/64ce47cceadd.dat", "songs/65da44a30ba4.dat", "songs/66536fb71905.dat", "songs/69436bb75293.dat", "songs/697f30353480.dat", "songs/6ae0e5630c39.dat", "songs/6b53e562a43c.dat", "songs/6c2289523c06.dat", "songs/6d679f3dd0e8.dat", "songs/70b1d4ac4a3c.dat", "songs/7662146dbf58.dat", "songs/76caa39d3591.dat", "songs/77480c8a6600.dat", "songs/77e3697e89c6.dat", "songs/78476a85881f.dat", "songs/78dd7cc6df32.dat", "songs/7c0e5f7e9fc2.dat", "songs/7d9e823c5804.dat", "songs/7f5e5d3df8bb.dat", "songs/7f763b71a0ef.dat", "songs/7fb28eab19c9.dat", "songs/7fb83d1ab4ff.dat", "songs/81c04f73bd26.dat", "songs/83585213a853.dat", "songs/8578abf6bbed.dat", "songs/86f1e8d7fa2c.dat", "songs/879a517cac78.dat", "songs/894ba5b2f586.dat", "songs/8a1371eaff44.dat", "songs/8a4187d2112e.dat", "songs/8a877ecc28a2.dat", "songs/8af93168e5c9.dat", "songs/8bacf4a5955f.dat", "songs/8c4146116ff2.dat", "songs/8cb124184eee.dat", "songs/8d4f1581c9cf.dat", "songs/8d5ade16e909.dat", "songs/8fa5b627fda9.dat", "songs/8fa86998fa17.dat", "songs/9204acce7585.dat", "songs/957b3cde34e8.dat", "songs/96e342243828.dat", "songs/970f597a3be5.dat", "songs/971adc3fd156.dat", "songs/977bbe168771.dat", "songs/97dfa29679e8.dat", "songs/98a6601f42db.dat", "songs/98db63eac7ca.dat", "songs/9bf49555a9c2.dat", "songs/9cfa59325595.dat", "songs/9ecc0168f398.dat", "songs/a0df383bc8a0.dat", "songs/a229e498b116.dat", "songs/a379f8253684.dat", "songs/a3b3d27ccfb1.dat", "songs/a428c3652b6b.dat", "songs/a519de1b4427.dat", "songs/a759716e15ed.dat", "songs/a91ea229565f.dat", "songs/abac2ae79877.dat", "songs/ac37e7cf7c03.dat", "songs/aca189f97c3d.dat", "songs/b2eaf61709d0.dat", "songs/b3d18c6eb754.dat", "songs/b47dc8e579a6.dat", "songs/b58c4d987c3d.dat", "songs/bb63bb4d1080.dat", "songs/bb7429699408.dat", "songs/bb9f6aaee96f.dat", "songs/bcf8d68563e2.dat", "songs/bd315b1a6408.dat", "songs/bdeaaaa78fec.dat", "songs/becc7cc23c68.dat", "songs/bee31a9fe00d.dat", "songs/bff5e8d4398f.dat", "songs/c279e1e30fc7.dat", "songs/c30e94bcee94.dat", "songs/c4d4cf74160f.dat", "songs/c56b7b657e45.dat", "songs/c58963036749.dat", "songs/c5ae891085c4.dat", "songs/c66b37aa9bb7.dat", "songs/c6e677819ef4.dat", "songs/c764267d9b4a.dat", "songs/c7dbd40d4391.dat", "songs/cab97c32d0e1.dat", "songs/cb3928aacf08.dat", "songs/cba3d0d826c9.dat", "songs/cc108ba472ff.dat", "songs/cdbb8aaebb0a.dat", "songs/ce09cad59c8a.dat", "songs/ce92d99983bf.dat", "songs/d00b59461f5c.dat", "songs/d0f5f824a608.dat", "songs/d1e5af6f8ff6.dat", "songs/d3952c222fbd.dat", "songs/d4270c2d69fa.dat", "songs/d4643cf5f1c4.dat", "songs/d770feeb4b0d.dat", "songs/d807ee2128ba.dat", "songs/d8126bf4e882.dat", "songs/d9eb67d7d87a.dat", "songs/da773e4e1e2a.dat", "songs/daec5059e242.dat", "songs/dbff6107bdff.dat", "songs/dc71fba0039d.dat", "songs/dd10b16a97b8.dat", "songs/df55f6d245fa.dat", "songs/e18145a968da.dat", "songs/e32d395e4fd6.dat", "songs/e7ecb37168f8.dat", "songs/e870ccf47f64.dat", "songs/e889223115e5.dat", "songs/e8eb5f5e3a6d.dat", "songs/ea71abe45c23.dat", "songs/eb53533b4aba.dat", "songs/eb8249bc7648.dat", "songs/ee4ed01d413d.dat", "songs/ef9dd996a089.dat", "songs/f04678333a58.dat", "songs/f16f3f62750c.dat", "songs/f290c82c1035.dat", "songs/f2a5896fbd0f.dat", "songs/f2c2622d774f.dat", "songs/f545422733a7.dat", "songs/f562d4da281f.dat", "songs/f6d1c8af32ef.dat", "songs/f7b6f9af7121.dat", "songs/f7b728750757.dat", "songs/f8640e70150e.dat", "songs/fbb455a44971.dat", "songs/fbce5059b5c1.dat", "songs/fc7dff6059eb.dat", "songs/fda81cee06f3.dat", "songs/fdc2488d2cb6.dat", "songs/fe6a6813c0fe.dat", "songs/ff0e7b998acf.dat", "songs/ffbacbe10a27.dat"];
const CORE = 'oiia-core-' + PACK, HEARD = 'oiia-songs';
const here = name => new URL(name, registration.scope).href;

// Fetch the whole game before this version counts. If a file is missing, nothing changes and the
// browser tries again at the next visit.
self.addEventListener('install', event => event.waitUntil((async () => {
	const core = await caches.open(CORE);
	const page = await fetch(here('./'), { cache: 'no-cache' });
	if (!page.ok || !(await page.clone().text()).includes(`"${PACK}"`)) throw new Error('The page is of another version');
	await core.addAll(FILES.map(here));
	await core.put(here('./'), page);
	await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
	for (const name of await caches.keys()) if (name.startsWith('oiia-core-') && name !== CORE) await caches.delete(name);
	const songs = await caches.open(HEARD), wanted = new Set(SONGS.map(here));
	for (const request of await songs.keys()) if (!wanted.has(request.url)) await songs.delete(request);
	await self.clients.claim();
})()));

// The newest page if it comes quickly, otherwise the one that is kept.
async function openPage() {
	const kept = await (await caches.open(CORE)).match(here('./'));
	const fresh = fetch(here('./'), { cache: 'no-cache' });
	if (!kept) return fresh;
	const slow = new Promise(done => setTimeout(done, 4000, kept));
	return Promise.race([fresh.then(answer => answer.ok ? answer : kept, () => kept), slow]);
}

async function song(event) {
	const songs = await caches.open(HEARD), kept = await songs.match(event.request.url);
	if (kept) return kept;
	const answer = await fetch(event.request);
	// A download that is stopped halfway, or a full device, only means that it is not kept.
	if (answer.ok) event.waitUntil(songs.put(event.request.url, answer.clone()).catch(() => {}));
	return answer;
}

const core = new Set(FILES.map(here));
self.addEventListener('fetch', event => {
	const url = event.request.url.split(/[?#]/)[0];
	if (event.request.method !== 'GET' || !url.startsWith(registration.scope)) return;
	if (event.request.mode === 'navigate') {
		if (url === here('./') || url === here('index.html')) event.respondWith(openPage());
	} else if (url.startsWith(here('songs/'))) event.respondWith(song(event));
	else if (core.has(url)) event.respondWith(caches.match(url).then(kept => kept || fetch(event.request)));
});
