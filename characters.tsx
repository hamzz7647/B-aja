import React from 'react';
import * as THREE from 'three';
import {B, Vox, numberBoxes} from './voxel';

export type Mouth = 'smile' | 'open' | 'o' | 'smirk' | 'frown' | 'flat' | 'puff';
export type Expr = {
	mouth?: Mouth;
	eye?: number; // 0..1.3 (keterbukaan mata)
	brow?: number; // sudut alis (+ = marah / menukik ke dalam)
	lift?: [number, number]; // angkat alis sisi +x / -x
	look?: [number, number];
	sparkle?: boolean;
	talk?: boolean;
	sweat?: boolean;
};

export type Pose = {
	x?: number;
	y?: number;
	z?: number;
	rx?: number;
	ry?: number;
	rz?: number;
	sc?: number;
	bodyY?: number;
	armP?: [number, number]; // [maju, keluar] lengan sisi +x
	armM?: [number, number]; // lengan sisi -x
	legP?: number;
	legM?: number;
	hx?: number; // kepala menunduk (+) / mendongak (-)
	hy?: number;
	hz?: number;
	cross?: boolean; // tangan bersilang
	pony?: number;
	expr?: Expr;
};

export type Spec = {
	name: string;
	skin: string;
	skinShade: string;
	headW: number;
	headH: number;
	headD: number;
	torsoW: number;
	torsoH: number;
	torsoD: number;
	legH: number;
	legT: number;
	armT: number;
	armLen: number;
	shirt: string;
	sleeve: string;
	shorts: string;
	shortsH: number;
	shoe: string;
	shoeKind: 'sandal' | 'boots' | 'sneaker';
	glove?: string;
	hair: B[];
	hairColor: string;
	number?: string;
	eyeW: number;
	eyeH: number;
	mouthW: number;
	ponytail?: boolean;
	headExtra?: B[];
	torsoExtra?: B[]; // koordinat: origin di dasar badan (y=0 = ujung bawah torso)
	defaultExpr?: Expr;
};

const hairBoxes = (
	W: number,
	H: number,
	D: number,
	c: string,
	extra: B[] = []
): B[] => [
	[0, H / 2 + 0.1, -0.05, W + 0.1, 0.34, D + 0.12, c],
	[0, 0.05, -D / 2 - 0.04, W + 0.1, H, 0.14, c],
	[W / 2 + 0.03, 0.3, -0.05, 0.12, 0.66, D * 0.8, c],
	[-W / 2 - 0.03, 0.3, -0.05, 0.12, 0.66, D * 0.8, c],
	...extra,
];

// ---------------- Bayu: kiper kecil, jabrik hitam ----------------
const bayuHair = (W: number, H: number, D: number): B[] => {
	const c = '#0E0E10';
	const spikes: B[] = [-0.55, -0.2, 0.15, 0.5].map((x, i) => {
		const h = [0.3, 0.52, 0.4, 0.26][i];
		return [x, H / 2 + 0.27 + h / 2, 0, 0.3, h, 0.5, c] as B;
	});
	return hairBoxes(W, H, D, c, [
		[0, H / 2 - 0.08, D / 2 + 0.02, W * 0.92, 0.22, 0.1, c],
		[-W * 0.28, H / 2 - 0.28, D / 2 + 0.02, 0.3, 0.2, 0.1, c],
		...spikes,
	]);
};
export const BAYU: Spec = {
	name: 'Bayu',
	skin: '#C98A55',
	skinShade: '#B27144',
	headW: 1.5,
	headH: 1.3,
	headD: 1.2,
	torsoW: 1.4,
	torsoH: 1.0,
	torsoD: 0.9,
	legH: 0.7,
	legT: 0.4,
	armT: 0.32,
	armLen: 0.75,
	shirt: '#2E9B2E',
	sleeve: '#1E6E1E',
	shorts: '#F2EDE4',
	shortsH: 0.5,
	shoe: '#D03A2E',
	shoeKind: 'sandal',
	glove: '#F2C12E',
	hair: bayuHair(1.5, 1.3, 1.2),
	hairColor: '#0E0E10',
	number: '1',
	eyeW: 0.4,
	eyeH: 0.42,
	mouthW: 0.4,
	defaultExpr: {mouth: 'smile', eye: 1.1, brow: 0.12},
};

// ---------------- Raka: tinggi ramping, poni miring cokelat ----------------
const rakaHair = (W: number, H: number, D: number): B[] => {
	const c = '#B5651D';
	return hairBoxes(W, H, D, c, [
		[-0.15, H / 2 - 0.02, D / 2 + 0.04, W * 0.8, 0.24, 0.1, c],
		[0.2, H / 2 - 0.22, D / 2 + 0.04, 0.5, 0.2, 0.1, c],
		[-0.25, H / 2 + 0.36, 0.1, 0.75, 0.3, 0.7, c],
		[0.2, H / 2 + 0.3, 0.2, 0.6, 0.26, 0.6, c],
	]);
};
export const RAKA: Spec = {
	name: 'Raka',
	skin: '#D69B64',
	skinShade: '#C0854F',
	headW: 1.2,
	headH: 1.2,
	headD: 1.0,
	torsoW: 1.15,
	torsoH: 1.3,
	torsoD: 0.65,
	legH: 1.6,
	legT: 0.36,
	armT: 0.32,
	armLen: 1.15,
	shirt: '#CF2B2B',
	sleeve: '#9E1F1F',
	shorts: '#F2EDE4',
	shortsH: 0.6,
	shoe: '#1A1A1A',
	shoeKind: 'boots',
	hair: rakaHair(1.2, 1.2, 1.0),
	hairColor: '#B5651D',
	number: '10',
	eyeW: 0.26,
	eyeH: 0.2,
	mouthW: 0.32,
	defaultExpr: {mouth: 'smirk', eye: 0.9, brow: 0.28, lift: [0.1, 0]},
};

// ---------------- Dimas: wasit bulat, topi hitam terbalik ----------------
export const DIMAS: Spec = {
	name: 'Dimas',
	skin: '#C58B5E',
	skinShade: '#AF774C',
	headW: 1.5,
	headH: 1.3,
	headD: 1.3,
	torsoW: 2.1,
	torsoH: 1.5,
	torsoD: 1.3,
	legH: 0.95,
	legT: 0.7,
	armT: 0.5,
	armLen: 1.0,
	shirt: '#F2D21B',
	sleeve: '#C9A90E',
	shorts: '#2F6FB5',
	shortsH: 0.85,
	shoe: '#F2F2F2',
	shoeKind: 'sneaker',
	hair: [],
	hairColor: '#0E0E10',
	eyeW: 0.26,
	eyeH: 0.24,
	mouthW: 0.4,
	headExtra: [
		[0, 0.78, -0.05, 1.62, 0.5, 1.45, '#101012'],
		[0, 0.55, -0.85, 0.9, 0.1, 0.5, '#2A2A2E'], // lidah topi (menghadap belakang)
		[0, 0.9, 0.2, 0.5, 0.08, 0.4, '#3A3A3E'],
		[0.78, 0.15, -0.05, 0.14, 0.7, 1.0, '#0E0E10'],
		[-0.78, 0.15, -0.05, 0.14, 0.7, 1.0, '#0E0E10'],
	],
	torsoExtra: [
		// perut bulat
		[0, 0.5, 0.1, 2.0, 0.9, 1.4, '#F2D21B'],
		[0, 1.05, 0.05, 2.25, 0.5, 1.4, '#F2D21B'],
		// tali dan peluit
		[-0.38, 1.38, 0.84, 0.09, 0.09, 0.05, '#9A9AA0'],
		[-0.3, 1.26, 0.84, 0.09, 0.09, 0.05, '#9A9AA0'],
		[-0.22, 1.14, 0.84, 0.09, 0.09, 0.05, '#9A9AA0'],
		[0.38, 1.38, 0.84, 0.09, 0.09, 0.05, '#9A9AA0'],
		[0.3, 1.26, 0.84, 0.09, 0.09, 0.05, '#9A9AA0'],
		[0.22, 1.14, 0.84, 0.09, 0.09, 0.05, '#9A9AA0'],
		[0, 0.98, 0.86, 0.34, 0.26, 0.1, '#C9C9D0'],
		[0, 1.1, 0.86, 0.14, 0.14, 0.1, '#B0B0B8'],
		// buku catatan
		[0.7, 0.62, 0.88, 0.5, 0.66, 0.12, '#17171A'],
		[0.7, 0.98, 0.89, 0.5, 0.1, 0.13, '#D8322A'],
	],
	defaultExpr: {mouth: 'flat', eye: 0.9, brow: 0.35},
};

// ---------------- Sari: kuncir kuda, kaus biru ----------------
export const SARI: Spec = {
	name: 'Sari',
	skin: '#D9A06E',
	skinShade: '#C48B5A',
	headW: 1.2,
	headH: 1.15,
	headD: 1.0,
	torsoW: 1.0,
	torsoH: 1.1,
	torsoD: 0.6,
	legH: 1.3,
	legT: 0.32,
	armT: 0.3,
	armLen: 1.0,
	shirt: '#1496C8',
	sleeve: '#0E6FA8',
	shorts: '#9A9AA0',
	shortsH: 0.5,
	shoe: '#F2F2F2',
	shoeKind: 'sneaker',
	hair: hairBoxes(1.2, 1.15, 1.0, '#0E0E10', [
		[0, 1.15 / 2 - 0.08, 0.5 + 0.03, 1.2 * 0.95, 0.28, 0.1, '#0E0E10'],
		[0.1, 1.15 / 2 - 0.3, 0.5 + 0.03, 0.5, 0.2, 0.1, '#0E0E10'],
	]),
	hairColor: '#0E0E10',
	eyeW: 0.3,
	eyeH: 0.34,
	mouthW: 0.34,
	ponytail: true,
	defaultExpr: {mouth: 'smile', eye: 1.15, brow: -0.05},
};

// ---------------- Anak-anak penonton (generik) ----------------
export const makeKid = (shirt: string, hair: string, skin: string): Spec => ({
	...RAKA,
	name: 'Kid',
	shirt,
	sleeve: shirt,
	skin,
	skinShade: skin,
	hair: hairBoxes(1.2, 1.2, 1.0, hair, [[0, 0.5, 0.52, 1.1, 0.25, 0.1, hair]]),
	hairColor: hair,
	number: undefined,
	shorts: '#3B4F8A',
	shoe: '#2A2A2A',
	defaultExpr: {mouth: 'smile', eye: 1, brow: 0},
});

// ---------------- Wajah ----------------
const Face: React.FC<{S: Spec; e: Expr; frame: number}> = ({S, e, frame}) => {
	const {headW: W, headH: H, headD: D} = S;
	const ex = {...S.defaultExpr, ...e};
	const z = D / 2 + 0.012;
	const eyeY = H * 0.06;
	const eyeX = W * 0.23;
	const eo = ex.eye ?? 1;
	const eh = Math.max(0.05, S.eyeH * eo);
	const brow = ex.brow ?? 0;
	const lift = ex.lift ?? [0, 0];
	const look = ex.look ?? [0, 0];
	const out: B[] = [];
	for (const s of [1, -1]) {
		const lf = s === 1 ? lift[0] : lift[1];
		if (eo < 0.3) {
			out.push([s * eyeX, eyeY, z, S.eyeW, 0.06, 0.04, '#1A0F0A']);
		} else {
			out.push([s * eyeX, eyeY, z, S.eyeW, eh, 0.04, '#FFFFFF']);
			const pw = S.eyeW * 0.55;
			const ph = Math.min(eh, S.eyeH * 0.9);
			const px = s * eyeX + look[0] * S.eyeW * 0.2;
			const py = eyeY + look[1] * eh * 0.2;
			out.push([px, py, z + 0.025, pw, ph, 0.04, '#1A0F0A']);
			if (ex.sparkle) {
				out.push([px + pw * 0.15, py + ph * 0.2, z + 0.05, pw * 0.38, pw * 0.38, 0.03, '#FFFFFF']);
				out.push([px - pw * 0.2, py - ph * 0.25, z + 0.05, pw * 0.2, pw * 0.2, 0.03, '#FFFFFF']);
			} else {
				out.push([px + pw * 0.15, py + ph * 0.22, z + 0.05, pw * 0.25, pw * 0.25, 0.03, '#FFFFFF']);
			}
		}
	}
	// nose
	out.push([0, -H * 0.06, z + 0.04, 0.14, 0.16, 0.12, S.skinShade]);
	return (
		<>
			<Vox b={out} shadow={false} />
			{/* alis */}
			{[1, -1].map((s) => (
				<mesh
					key={s}
					position={[s * eyeX, eyeY + eh / 2 + 0.1 + (s === 1 ? lift[0] : lift[1]), z + 0.02]}
					rotation={[0, 0, s * brow]}
					scale={[S.eyeW * 1.15, 0.09, 0.05]}
				>
					<boxGeometry args={[1, 1, 1]} />
					<meshStandardMaterial color={S.hairColor === '#B5651D' ? '#5A3010' : '#14100E'} roughness={0.8} />
				</mesh>
			))}
			<Mouth S={S} ex={ex} frame={frame} z={z} />
			{ex.sweat && (
				<Vox b={[[W * 0.36, H * 0.28, z + 0.01, 0.13, 0.22, 0.05, '#8FD3F4']]} shadow={false} />
			)}
		</>
	);
};

const Mouth: React.FC<{S: Spec; ex: Expr; frame: number; z: number}> = ({S, ex, frame, z}) => {
	const my = -S.headH * 0.28;
	const mw = S.mouthW;
	const dark = '#4A1010';
	const lip = '#6B2A1A';
	const b: B[] = [];
	let kind: Mouth = ex.mouth ?? 'smile';
	let mh = 0.2;
	if (ex.talk) {
		kind = 'open';
		mh = 0.07 + 0.2 * Math.abs(Math.sin(frame * 0.7));
	}
	if (kind === 'open') {
		const w = mw * 0.75;
		const h = ex.talk ? mh : 0.3;
		b.push([0, my, z, w, h, 0.05, dark]);
		b.push([0, my - h * 0.3, z + 0.02, w * 0.6, h * 0.4, 0.03, '#E0524D']);
		b.push([0, my + h * 0.42, z + 0.025, w * 0.8, 0.07, 0.03, '#FFFFFF']);
	} else if (kind === 'o') {
		b.push([0, my, z, 0.17, 0.24, 0.05, dark]);
	} else if (kind === 'smile') {
		b.push([0, my, z, mw, 0.07, 0.04, lip]);
		b.push([mw / 2 + 0.03, my + 0.06, z, 0.07, 0.07, 0.04, lip]);
		b.push([-mw / 2 - 0.03, my + 0.06, z, 0.07, 0.07, 0.04, lip]);
	} else if (kind === 'smirk') {
		b.push([0.03, my, z, mw, 0.07, 0.04, lip]);
		b.push([mw / 2 + 0.06, my + 0.06, z, 0.07, 0.07, 0.04, lip]);
		b.push([-mw / 2 - 0.0, my - 0.02, z, 0.06, 0.06, 0.04, lip]);
	} else if (kind === 'frown') {
		b.push([0, my, z, mw, 0.07, 0.04, lip]);
		b.push([mw / 2 + 0.03, my - 0.06, z, 0.07, 0.07, 0.04, lip]);
		b.push([-mw / 2 - 0.03, my - 0.06, z, 0.07, 0.07, 0.04, lip]);
	} else if (kind === 'puff') {
		b.push([0, my - 0.02, z, 0.16, 0.07, 0.04, lip]);
		b.push([S.headW * 0.32, my + 0.12, z + 0.06, 0.34, 0.32, 0.18, S.skinShade]);
		b.push([-S.headW * 0.32, my + 0.12, z + 0.06, 0.34, 0.32, 0.18, S.skinShade]);
	} else {
		b.push([0, my, z, mw * 0.8, 0.07, 0.04, lip]);
	}
	return <Vox b={b} shadow={false} />;
};

// ---------------- Karakter ----------------
export const Character: React.FC<{spec: Spec; pose: Pose; frame: number}> = ({spec: S, pose, frame}) => {
	const p = {
		x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, sc: 1, bodyY: 0,
		armP: [0, 0.08] as [number, number],
		armM: [0, 0.08] as [number, number],
		legP: 0, legM: 0, hx: 0, hy: 0, hz: 0, cross: false, pony: 0,
		expr: {} as Expr,
		...pose,
	};
	const W = S.torsoW;
	const H = S.torsoH;
	const D = S.torsoD;
	const ty = S.legH + 0.12; // dasar torso
	const pivot = S.legH + H / 2;
	const legL = S.legH - 0.1;
	const legX = Math.max(S.legT * 0.65, W * 0.25);
	const handS = S.glove ? S.armT + 0.3 : S.armT + 0.04;

	const Leg: React.FC<{s: number; ang: number}> = ({s, ang}) => {
		const shoe: B[] =
			S.shoeKind === 'sandal'
				? [
						[0, -legL + 0.05, 0.1, S.legT + 0.1, 0.14, S.legT + 0.3, S.shoe],
						[-0.1, -legL + 0.15, S.legT / 2 + 0.2, 0.1, 0.1, 0.12, S.skin],
						[0.0, -legL + 0.15, S.legT / 2 + 0.2, 0.1, 0.1, 0.12, S.skin],
						[0.1, -legL + 0.15, S.legT / 2 + 0.2, 0.1, 0.1, 0.12, S.skin],
					]
				: S.shoeKind === 'boots'
					? [
							[0, -legL + 0.12, 0.1, S.legT + 0.1, 0.3, S.legT + 0.35, S.shoe],
							[0, -legL + 0.22, 0.12, S.legT + 0.12, 0.06, S.legT * 0.7, '#8C8C92'],
						]
					: [[0, -legL + 0.12, 0.08, S.legT + 0.1, 0.3, S.legT + 0.35, S.shoe]];
		return (
			<group position={[s * legX, S.legH - 0.1, 0]} rotation={[-ang, 0, 0]}>
				<Vox
					b={[
						[0, -legL / 2, 0, S.legT, legL, S.legT, S.skin],
						[0, -S.shortsH / 2 + 0.06, 0, S.legT + 0.08, S.shortsH, S.legT + 0.08, S.shorts],
						...shoe,
					]}
				/>
			</group>
		);
	};

	const Arm: React.FC<{s: number; a: [number, number]}> = ({s, a}) => (
		<group
			position={[s * (W / 2 + S.armT / 2 - 0.02), ty + H - S.armT * 0.55, 0]}
			rotation={[-a[0], 0, s * a[1]]}
		>
			<Vox
				b={[
					[0, -0.2, 0, S.armT + 0.1, 0.46, S.armT + 0.1, S.shirt],
					[0, -0.42, 0, S.armT + 0.12, 0.08, S.armT + 0.12, S.sleeve],
					[0, -S.armLen / 2 - 0.05, 0, S.armT, S.armLen - 0.1, S.armT, S.skin],
					[0, -S.armLen - 0.02, 0.02, handS, handS, handS, S.glove ?? S.skin],
					...(S.glove
						? ([[0, -S.armLen + 0.12, 0, S.armT + 0.34, 0.1, S.armT + 0.34, '#D9A61C']] as B[])
						: []),
				]}
			/>
		</group>
	);

	const hairAndHead: B[] = [
		[0, 0, 0, S.headW, S.headH, S.headD, S.skin],
		[S.headW / 2 + 0.03, -0.05, 0, 0.1, 0.3, 0.26, S.skinShade],
		[-S.headW / 2 - 0.03, -0.05, 0, 0.1, 0.3, 0.26, S.skinShade],
	];

	return (
		<group
			position={[p.x, p.y + pivot * p.sc, p.z]}
			rotation={new THREE.Euler(p.rx, p.ry, p.rz, 'YXZ')}
			scale={p.sc}
		>
			<group position={[0, -pivot + p.bodyY, 0]}>
				<Leg s={1} ang={p.legP} />
				<Leg s={-1} ang={p.legM} />
				{/* torso */}
				<Vox
					b={[
						[0, ty + H / 2, 0, W, H, D, S.shirt],
						[0, ty + 0.04, 0, W + 0.02, 0.1, D + 0.02, S.sleeve],
						[0, S.legH - 0.08, 0, W - 0.02, 0.42, D - 0.02, S.shorts],
						[0, ty + H - 0.06, D / 2 + 0.005, 0.38, 0.16, 0.02, S.skinShade],
						[0, ty + H + 0.06, 0, 0.36, 0.2, 0.36, S.skin],
						...(S.number ? numberBoxes(S.number, ty + H * 0.72, D / 2 + 0.035, 0.15) : []),
					]}
				/>
				{S.torsoExtra && (
					<group position={[0, ty, 0]}>
						<Vox b={S.torsoExtra} />
					</group>
				)}
				{/* lengan */}
				{p.cross ? (
					<Vox
						b={[
							[W / 2 + 0.12, ty + H - 0.28, 0.05, 0.3, 0.5, 0.3, S.shirt],
							[-W / 2 - 0.12, ty + H - 0.28, 0.05, 0.3, 0.5, 0.3, S.shirt],
							[W / 2 + 0.12, ty + H - 0.6, 0.12, 0.28, 0.3, 0.3, S.skin],
							[-W / 2 - 0.12, ty + H - 0.6, 0.12, 0.28, 0.3, 0.3, S.skin],
							[0, ty + H * 0.58, D / 2 + 0.18, W + 0.3, 0.28, 0.28, S.skin],
							[0, ty + H * 0.58 + 0.2, D / 2 + 0.3, W * 0.7, 0.26, 0.26, S.skin],
							[W * 0.36, ty + H * 0.58 + 0.2, D / 2 + 0.3, 0.34, 0.34, 0.3, S.skinShade],
							[-W * 0.36, ty + H * 0.58, D / 2 + 0.34, 0.34, 0.34, 0.3, S.skinShade],
						]}
					/>
				) : (
					<>
						<Arm s={1} a={p.armP} />
						<Arm s={-1} a={p.armM} />
					</>
				)}
				{/* kepala */}
				<group
					position={[0, ty + H + 0.12, 0]}
					rotation={[p.hx, p.hy, p.hz]}
				>
					<group position={[0, S.headH / 2 + 0.02, 0]}>
						<Vox b={hairAndHead} />
						<Vox b={S.hair} />
						{S.headExtra && <Vox b={S.headExtra} />}
						{S.ponytail && (
							<group position={[0, S.headH / 2 + 0.02, -S.headD / 2 - 0.15]} rotation={[0, 0, p.pony]}>
								<Vox
									b={[
										[0, 0.15, 0, 0.5, 0.5, 0.5, S.hairColor],
										[0.2, 0.45, -0.1, 0.5, 0.5, 0.45, S.hairColor],
										[0.55, 0.1, -0.15, 0.45, 0.9, 0.4, S.hairColor],
										[0.7, -0.55, -0.1, 0.35, 0.5, 0.34, S.hairColor],
									]}
								/>
							</group>
						)}
						<Face S={S} e={p.expr} frame={frame} />
					</group>
				</group>
			</group>
		</group>
	);
};
