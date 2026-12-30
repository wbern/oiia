// Keeps the game on the device, so that it installs like an app and starts without a connection.
// tools/site.py fills in the three lists. Every file but the page is named after its contents,
// so a kept copy never gets old.
const PACK = "game-1adb27aa4d2a.pck";
const FILES = ["game-1adb27aa4d2a.pck", "cat.webp", "engine-1da60dc2f6c9.audio.position.worklet.js", "engine-1da60dc2f6c9.audio.worklet.js", "engine-1da60dc2f6c9.js", "engine-1da60dc2f6c9.wasm", "font.ttf", "manifest.json"];
const SONGS = ["songs/01246d55f426.dat", "songs/01375fbc4a0a.dat", "songs/0159686a688e.dat", "songs/033dfa880c26.dat", "songs/041259e9c4c4.dat", "songs/04352352d8c9.dat", "songs/06192368eed5.dat", "songs/063e15002fea.dat", "songs/06881f73842e.dat", "songs/06fc65bcde1b.dat", "songs/089c208f9d41.dat", "songs/096a90f7c71d.dat", "songs/097dc686dbcd.dat", "songs/0ba0ae0d8a85.dat", "songs/0caceaf83993.dat", "songs/0d8682e285be.dat", "songs/0f6b1bdfaad3.dat", "songs/0f8105117ca3.dat", "songs/10cc3a96e39d.dat", "songs/113c47890b54.dat", "songs/114e7b5132ea.dat", "songs/130d08490ece.dat", "songs/1349a2ae1da7.dat", "songs/1456e24fe595.dat", "songs/15fa563f7a09.dat", "songs/165bee0c060b.dat", "songs/171f01c94fbf.dat", "songs/17ab8111c26b.dat", "songs/17dad02dc5f2.dat", "songs/183d53b3c037.dat", "songs/1851a9f83d12.dat", "songs/18d03897375d.dat", "songs/19c7f8df7858.dat", "songs/1a7afd4bc1d0.dat", "songs/1b281e116b29.dat", "songs/1bb6ed097e12.dat", "songs/2063bb3af410.dat", "songs/2146a4e40672.dat", "songs/23108fb68501.dat", "songs/23beae151619.dat", "songs/242a467143c4.dat", "songs/244a8b0109e9.dat", "songs/25cf6a24d2c5.dat", "songs/26850adeab6f.dat", "songs/2720f2291db8.dat", "songs/2768db4dcd85.dat", "songs/2779757158e2.dat", "songs/283522fa6ac3.dat", "songs/284e1f63fdfa.dat", "songs/28756fa55a13.dat", "songs/28edb9ae6f8a.dat", "songs/29576973cdfc.dat", "songs/298f6ea1fcb5.dat", "songs/2af9121fe440.dat", "songs/2b681972ba29.dat", "songs/2d2314cc748c.dat", "songs/30fe4f088b74.dat", "songs/310c619b4f22.dat", "songs/318a0f3fa263.dat", "songs/32c7661053c8.dat", "songs/333281d2675e.dat", "songs/3338f7022fc6.dat", "songs/3388aedba3ec.dat", "songs/362acad31fd5.dat", "songs/36ca44213990.dat", "songs/374392f1246a.dat", "songs/37f0047d36e6.dat", "songs/3abde0078420.dat", "songs/3b4945eb1d8a.dat", "songs/3b5894249d05.dat", "songs/3b89a2d383f8.dat", "songs/3e048e4fc80c.dat", "songs/3e1ae0cf61c9.dat", "songs/40053f349c01.dat", "songs/40cdeea99dc0.dat", "songs/4139d761d746.dat", "songs/414787933c16.dat", "songs/41bb8aba5932.dat", "songs/42f5d9df8617.dat", "songs/441740b1558d.dat", "songs/448f285abb1d.dat", "songs/44b5c3b9d1a5.dat", "songs/456b9519ab9c.dat", "songs/46f4023c8409.dat", "songs/47c9195e370e.dat", "songs/4801c7fc5c96.dat", "songs/488a32d84572.dat", "songs/49025d85707a.dat", "songs/490541579fbb.dat", "songs/4d72a569152e.dat", "songs/4db4e2699eb1.dat", "songs/4e08019950f1.dat", "songs/4f9a35289d37.dat", "songs/4fa183caa573.dat", "songs/51d50a9e510a.dat", "songs/51f277e3cd31.dat", "songs/52410df87511.dat", "songs/528d58bc3c4b.dat", "songs/534588fd70d6.dat", "songs/578f312d4dd4.dat", "songs/5b200e1455a6.dat", "songs/5c8ecd16bf8b.dat", "songs/62c92fd72f73.dat", "songs/6336427af804.dat", "songs/633ae5a93152.dat", "songs/634b58a7879c.dat", "songs/64ce47cceadd.dat", "songs/65da44a30ba4.dat", "songs/66536fb71905.dat", "songs/69436bb75293.dat", "songs/6ae0e5630c39.dat", "songs/6b53e562a43c.dat", "songs/6c2289523c06.dat", "songs/6d54e62e4827.dat", "songs/6d679f3dd0e8.dat", "songs/6f00a411ff9e.dat", "songs/6fa1b282130c.dat", "songs/7172d5487d8f.dat", "songs/72f87b8a428f.dat", "songs/76caa39d3591.dat", "songs/76f3980e006f.dat", "songs/77480c8a6600.dat", "songs/77e3697e89c6.dat", "songs/78476a85881f.dat", "songs/78dd7cc6df32.dat", "songs/7a25f04d3dfd.dat", "songs/7c0e5f7e9fc2.dat", "songs/7e7c9f992866.dat", "songs/7f5e5d3df8bb.dat", "songs/7f763b71a0ef.dat", "songs/7fb83d1ab4ff.dat", "songs/81c04f73bd26.dat", "songs/82aa5a0b7b90.dat", "songs/83585213a853.dat", "songs/84c1fbe9aa0c.dat", "songs/879a517cac78.dat", "songs/87b09b4796af.dat", "songs/884fed1131e0.dat", "songs/899863724796.dat", "songs/89d4dd73ba8d.dat", "songs/8a1371eaff44.dat", "songs/8a877ecc28a2.dat", "songs/8af93168e5c9.dat", "songs/8c5ee2ba4801.dat", "songs/8cd67bb8e7a3.dat", "songs/8cf2aa9e342e.dat", "songs/8d5913a2157e.dat", "songs/8d5ade16e909.dat", "songs/8e794247e846.dat", "songs/8fa5b627fda9.dat", "songs/91000f8272b8.dat", "songs/9204acce7585.dat", "songs/957b3cde34e8.dat", "songs/9625fffb77b9.dat", "songs/96a715286547.dat", "songs/96e342243828.dat", "songs/970f597a3be5.dat", "songs/971adc3fd156.dat", "songs/977bbe168771.dat", "songs/97dfa29679e8.dat", "songs/98a6601f42db.dat", "songs/992c81dc845c.dat", "songs/9a04e3a8c230.dat", "songs/9a7c1394689c.dat", "songs/9b28ef4af919.dat", "songs/9bf49555a9c2.dat", "songs/9cfa59325595.dat", "songs/9dcccdcbaa22.dat", "songs/9e449b15f32e.dat", "songs/9f2224fd4fc3.dat", "songs/a0bf7574b922.dat", "songs/a1715a55b6aa.dat", "songs/a38b07b543d6.dat", "songs/a428c3652b6b.dat", "songs/a519de1b4427.dat", "songs/a759716e15ed.dat", "songs/a91ea229565f.dat", "songs/aca189f97c3d.dat", "songs/ad8b542e7113.dat", "songs/adf34f3cd1c5.dat", "songs/ae2ee47bf355.dat", "songs/ae31235aadf4.dat", "songs/afd1ee8d0ca8.dat", "songs/b16d34282af4.dat", "songs/b201ebd651b2.dat", "songs/b2eaf61709d0.dat", "songs/b51b0a3fdbe6.dat", "songs/bb63bb4d1080.dat", "songs/bb7429699408.dat", "songs/bb9f6aaee96f.dat", "songs/bdd53fd286fa.dat", "songs/bdeaaaa78fec.dat", "songs/becc7cc23c68.dat", "songs/bf7c69b3887d.dat", "songs/bff5e8d4398f.dat", "songs/c30e94bcee94.dat", "songs/c66b37aa9bb7.dat", "songs/c6e677819ef4.dat", "songs/c764267d9b4a.dat", "songs/c7dbd40d4391.dat", "songs/c9c671bdb970.dat", "songs/cab97c32d0e1.dat", "songs/cb3928aacf08.dat", "songs/cba3d0d826c9.dat", "songs/cbb04d52589c.dat", "songs/cc108ba472ff.dat", "songs/ccddb4b7e60a.dat", "songs/cde3f994b443.dat", "songs/ce09cad59c8a.dat", "songs/ce3f1a6ca3e1.dat", "songs/ce47693afa13.dat", "songs/d0a1a65131a3.dat", "songs/d0d2aa4ed44c.dat", "songs/d0f5f824a608.dat", "songs/d21053562e03.dat", "songs/d633dade237d.dat", "songs/d7388aca7d89.dat", "songs/d7608ee7e471.dat", "songs/d770feeb4b0d.dat", "songs/d9eb67d7d87a.dat", "songs/da773e4e1e2a.dat", "songs/daec5059e242.dat", "songs/dbff6107bdff.dat", "songs/dc739d48f500.dat", "songs/dd10b16a97b8.dat", "songs/df55f6d245fa.dat", "songs/e18145a968da.dat", "songs/e36cd2a5c72f.dat", "songs/e402abf98179.dat", "songs/e7ecb37168f8.dat", "songs/e889223115e5.dat", "songs/e8eb5f5e3a6d.dat", "songs/edf3fc63ded9.dat", "songs/ee4ed01d413d.dat", "songs/ef9dd996a089.dat", "songs/f16f3f62750c.dat", "songs/f1de581df10f.dat", "songs/f290c82c1035.dat", "songs/f2a5896fbd0f.dat", "songs/f33045098b73.dat", "songs/f46fe8e0b04f.dat", "songs/f4bce57e102a.dat", "songs/f572e8b06b11.dat", "songs/f6d1c8af32ef.dat", "songs/f8640e70150e.dat", "songs/fa3109d3f796.dat", "songs/fa8178c15663.dat", "songs/fbb455a44971.dat", "songs/fbce5059b5c1.dat", "songs/fc46d322948d.dat", "songs/fc7dff6059eb.dat", "songs/ff0e7b998acf.dat", "songs/ffbacbe10a27.dat"];
const CORE = 'oiia-core-' + PACK, HEARD = 'oiia-songs';
const here = name => new URL(name, registration.scope).href;

// The whole game has to be here before this version counts. If a file is missing, nothing changes
// and the browser tries again at the next visit. The page puts the big files here while it loads
// them, and what did not change is copied from the version before, so that nothing is fetched twice.
self.addEventListener('install', event => event.waitUntil((async () => {
	const core = await caches.open(CORE);
	const page = await fetch(here('./'), { cache: 'no-cache' });
	if (!page.ok || !(await page.clone().text()).includes(`"${PACK}"`)) throw new Error('The page is of another version');
	await Promise.all(FILES.map(here).map(async file => {
		if (await core.match(file)) return;
		const kept = await caches.match(file);
		if (kept) await core.put(file, kept); else await core.add(file);
	}));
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
