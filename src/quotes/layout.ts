// Where the donuts and floating shapes go. Seeded random numbers, so the
// layout is the same on every visit and every render.

export type Vec3 = [number, number, number];

export type DonutData = {
	position: Vec3;
	scale: number;
	rotation: Vec3;
};

export type ShapeKind = "box" | "octahedron" | "icosahedron" | "cone" | "ring";

export type ShapeData = DonutData & {
	kind: ShapeKind;
	speed: number;
	direction: 1 | -1;
};

function makeRand(seed: number) {
	let s = seed;
	return () => {
		s = (s * 16807) % 2147483647;
		return (s - 1) / 2147483646;
	};
}

// A point on a spherical shell between rMin and rMax, evenly spread
// (Marsaglia's method), so the camera sees even coverage from any angle
// and nothing sits on top of the text in the middle.
function sphericalPoint(rand: () => number, rMin: number, rMax: number): Vec3 {
	let x1: number, x2: number, lenSq: number;
	do {
		x1 = rand() * 2 - 1;
		x2 = rand() * 2 - 1;
		lenSq = x1 * x1 + x2 * x2;
	} while (lenSq >= 1);

	const sq = Math.sqrt(1 - lenSq);
	const r = rMin + rand() * (rMax - rMin);
	return [2 * x1 * sq * r, 2 * x2 * sq * r, (1 - 2 * lenSq) * r];
}

function makeDonuts(count: number): DonutData[] {
	const rand = makeRand(42);
	return Array.from({ length: count }, () => ({
		position: sphericalPoint(rand, 5, 12),
		scale: 0.2 + rand() * 0.2,
		rotation: [rand() * Math.PI, rand() * Math.PI, 0],
	}));
}

const KINDS: ShapeKind[] = ["box", "octahedron", "icosahedron", "cone", "ring"];

function makeShapes(count: number): ShapeData[] {
	const rand = makeRand(137);
	return Array.from({ length: count }, () => ({
		kind: KINDS[Math.floor(rand() * KINDS.length)],
		position: sphericalPoint(rand, 4, 10),
		scale: 0.15 + rand() * 0.2,
		rotation: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI],
		speed: 0.05 + rand() * 0.15,
		direction: rand() > 0.5 ? 1 : -1,
	}));
}

export const DONUTS = makeDonuts(100);
export const SHAPES = makeShapes(40);
