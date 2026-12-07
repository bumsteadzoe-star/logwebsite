/*
  The network map's base (redesign round 6, Zoe's map brief §1): real
  geography from Natural Earth via world-atlas, as GeoJSON for MapLibre.

    land       50m land polygons (Antarctica dropped; the map stops at 55°S)
    coast      the 50m land outline as lines (Natural Earth's coastline is the
               same edge)
    borders    110m country borders, interior edges only
    graticule  every 30°

  One file, public/map/world.json: { land, coast, borders, graticule }.
  Coordinates are rounded to 3 decimals (~100m), plenty at the map's max
  zoom. Run with `npm run build:map`; the output is committed.
*/
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { feature, mesh } from "topojson-client";

const read = (f) => JSON.parse(readFileSync(new URL(`../node_modules/world-atlas/${f}`, import.meta.url)));
const land50 = read("land-50m.json");
const countries110 = read("countries-110m.json");

const round = (n) => Math.round(n * 1000) / 1000;
const roundCoords = (c) => (typeof c[0] === "number" ? [round(c[0]), round(c[1])] : c.map(roundCoords));

/* Three rings cross the antimeridian (Eurasia at Chukotka, Wrangel Island,
   Fiji): make their longitudes continuous (e.g. 179 → 181, not -179), so
   MapLibre doesn't draw a band across the whole world. MapLibre wraps the
   part past 180° back onto the other side. */
const unwrap = (ring) => {
	let off = 0;
	const out = ring.map(([lng, lat], i) => {
		if (i) {
			const d = lng + off - ring[i - 1][0] - offPrev;
			if (d > 180) off -= 360;
			else if (d < -180) off += 360;
		}
		offPrev = off;
		return [lng + off, lat];
	});
	// keep the bulk of the ring in -180…180
	const mean = out.reduce((a, [lng]) => a + lng, 0) / out.length;
	const shift = -360 * Math.round(mean / 360);
	return shift ? out.map(([lng, lat]) => [lng + shift, lat]) : out;
};
let offPrev = 0;

/* Drop rings that lie wholly south of 56°S (Antarctica and its islands). */
const south = (ring) => ring.every(([, lat]) => lat < -56);

const landFeature = feature(land50, land50.objects.land);
const landPolys = (landFeature.type === "FeatureCollection" ? landFeature.features : [landFeature])
	.flatMap((f) => (f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates]))
	.filter((poly) => !south(poly[0]))
	.map((poly) => poly.map((ring) => ((offPrev = 0), unwrap(ring))));

const land = {
	type: "FeatureCollection",
	features: [{ type: "Feature", properties: {}, geometry: { type: "MultiPolygon", coordinates: roundCoords(landPolys) } }],
};

const coastLines = mesh(land50, land50.objects.land)
	.coordinates.filter((line) => !south(line))
	.map((line) => ((offPrev = 0), unwrap(line)));
const coast = {
	type: "FeatureCollection",
	features: [{ type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: roundCoords(coastLines) } }],
};

const borderMesh = mesh(countries110, countries110.objects.countries, (a, b) => a !== b);
const borders = {
	type: "FeatureCollection",
	features: [{ type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: roundCoords(borderMesh.coordinates) } }],
};

const lines = [];
for (let lng = -180; lng <= 180; lng += 30) {
	const l = [];
	for (let lat = -60; lat <= 80; lat += 2) l.push([lng, lat]);
	lines.push(l);
}
for (let lat = -30; lat <= 60; lat += 30) {
	const l = [];
	for (let lng = -180; lng <= 180; lng += 2) l.push([lng, lat]);
	lines.push(l);
}
const graticule = {
	type: "FeatureCollection",
	features: [{ type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates: lines } }],
};

mkdirSync(new URL("../public/map/", import.meta.url), { recursive: true });
const out = new URL("../public/map/world.json", import.meta.url);
writeFileSync(out, JSON.stringify({ land, coast, borders, graticule }));
console.log(`world.json: ${(readFileSync(out).length / 1e6).toFixed(2)} MB, ${landPolys.length} land polygons`);
