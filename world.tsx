import React from 'react';
import * as THREE from 'three';
import {B, Vox, V3, mulberry} from './voxel';
import {Character, Spec, makeKid, Pose} from './characters';

export const GZ = -9; // garis gawang
export const SPOT: V3 = [0, 0.28, -3]; // titik penalti (pusat bola)
export const TREE_X = 9;
export const TREE_Z = -8;
export const BALL_STUCK: V3 = [8.55, 5.95, -6.3];

export const Lights: React.FC = () => (
	<>
		<color attach="background" args={['#FFD9A8']} />
		<fog attach="fog" args={['#FFD9A8', 38, 95]} />
		<ambientLight intensity={1.3} color="#FFEBD2" />
		<hemisphereLight args={['#FFE9C8', '#9AB860', 0.7]} />
		{/* matahari sore dari kiri belakang */}
		<directionalLight
			position={[-16, 13, -13]}
			intensity={2.1}
			color="#FFC47E"
			castShadow
			shadow-mapSize-width={2048}
			shadow-mapSize-height={2048}
			shadow-camera-left={-24}
			shadow-camera-right={24}
			shadow-camera-top={24}
			shadow-camera-bottom={-24}
			shadow-camera-near={1}
			shadow-camera-far={70}
			shadow-bias={-0.0004}
		/>
		{/* isi lembut dari depan */}
		<directionalLight position={[5, 6, 14]} intensity={1.35} color="#FFF3E2" />
	</>
);

const rng = mulberry(7);
const groundBoxes: B[] = (() => {
	const out: B[] = [[0, -0.25, 0, 90, 0.5, 90, '#5FA83A']];
	for (let i = 0; i < 70; i++) {
		const w = 1 + rng() * 3;
		const d = 1 + rng() * 3;
		const dirt = rng() < 0.3;
		out.push([
			(rng() - 0.5) * 36,
			dirt ? 0.012 : 0.006,
			-14 + rng() * 26,
			w,
			dirt ? 0.024 : 0.012,
			d,
			dirt ? '#9C6B3A' : rng() < 0.5 ? '#74B843' : '#4F9632',
		]);
	}
	// garis kapur agak pudar
	const L = '#EAE8DA';
	out.push([0, 0.02, GZ - 0.3, 26, 0.02, 0.16, L]);
	out.push([0, 0.02, 1.2, 16, 0.02, 0.16, L]);
	out.push([8, 0.02, -4, 0.16, 0.02, 10.4, L]);
	out.push([-8, 0.02, -4, 0.16, 0.02, 10.4, L]);
	out.push([0, 0.025, -3, 0.34, 0.02, 0.34, '#FFFFFF']);
	// rumput voxel
	for (let i = 0; i < 160; i++) {
		const h = 0.18 + rng() * 0.3;
		out.push([
			(rng() - 0.5) * 40,
			h / 2,
			-18 + rng() * 34,
			0.12,
			h,
			0.12,
			rng() < 0.5 ? '#3F8A2C' : '#8CC24F',
		]);
	}
	return out;
})();

export const Ground: React.FC = () => <Vox b={groundBoxes} />;

const netBoxes: B[] = (() => {
	const out: B[] = [];
	const c = '#E4E4DA';
	const gd = 2.4;
	const h = 3.6;
	// panel belakang
	for (let x = -4.5; x <= 4.51; x += 0.6) out.push([x, h / 2, GZ - gd, 0.045, h, 0.045, c]);
	for (let y = 0.3; y <= h + 0.01; y += 0.6) out.push([0, y, GZ - gd, 9, 0.045, 0.045, c]);
	// panel samping
	for (const s of [1, -1]) {
		for (let z = 0; z <= gd + 0.01; z += 0.6) out.push([s * 4.5, h / 2, GZ - z, 0.045, h, 0.045, c]);
		for (let y = 0.3; y <= h + 0.01; y += 0.6) out.push([s * 4.5, y, GZ - gd / 2, 0.045, 0.045, gd, c]);
	}
	// atap
	for (let x = -4.5; x <= 4.51; x += 0.6) out.push([x, h + 0.1, GZ - gd / 2, 0.045, 0.045, gd, c]);
	for (let z = 0; z <= gd + 0.01; z += 0.6) out.push([0, h + 0.1, GZ - z, 9, 0.045, 0.045, c]);
	// tambalan jaring
	out.push([-2.2, 1.9, GZ - gd + 0.04, 1.1, 0.9, 0.05, '#A9B3A0']);
	return out;
})();

export const Goal: React.FC = () => (
	<>
		<Vox
			b={[
				[4.5, 2, GZ, 0.3, 4, 0.3, '#B5835A'],
				[-4.5, 2, GZ, 0.3, 4, 0.3, '#B5835A'],
				[0, 4, GZ, 9.3, 0.3, 0.3, '#B5835A'],
				[4.5, 1.7, GZ - 2.4, 0.2, 3.4, 0.2, '#A27346'],
				[-4.5, 1.7, GZ - 2.4, 0.2, 3.4, 0.2, '#A27346'],
			]}
		/>
		<Vox b={netBoxes} shadow={false} />
	</>
);

const canopy: B[] = [
	[0, 8.0, 0, 4.4, 1.6, 4.0, '#3F8F34'],
	[-1.6, 8.9, 0.4, 2.8, 1.4, 2.8, '#4FA33C'],
	[1.7, 9.1, -0.4, 2.8, 1.5, 2.6, '#2F7A2C'],
	[0.2, 9.9, 0, 2.6, 1.2, 2.4, '#4FA33C'],
	[-2.4, 7.5, 0.8, 2.2, 1.3, 2.4, '#2F7A2C'],
	[2.6, 7.6, 0.9, 2.2, 1.3, 2.2, '#3F8F34'],
	[0, 7.0, 1.6, 3.0, 1.2, 1.6, '#4FA33C'],
	[-1.0, 8.2, 1.8, 1.6, 1.0, 1.2, '#2F7A2C'],
	[1.4, 8.6, 1.6, 1.4, 0.9, 1.1, '#4FA33C'],
	// jambu
	[-1.9, 6.9, 1.9, 0.4, 0.4, 0.4, '#B8D96A'],
	[2.2, 7.2, 1.5, 0.4, 0.4, 0.4, '#B8D96A'],
	[0.6, 6.5, 1.7, 0.35, 0.35, 0.35, '#C7E27A'],
];
export const Tree: React.FC = () => (
	<group position={[TREE_X, 0, TREE_Z]}>
		<Vox
			b={[
				[0, 3.1, 0, 1.1, 6.2, 1.1, '#7A4B2A'],
				[0, 0.2, 0, 1.5, 0.4, 1.5, '#6A3F22'],
				[-0.7, 6.4, 0.5, 0.35, 1.4, 0.35, '#7A4B2A'],
				[0.7, 6.5, 0.5, 0.35, 1.4, 0.35, '#7A4B2A'],
				[-0.4, 6.6, -0.2, 0.3, 1.0, 0.3, '#6A3F22'],
				[-0.45, 5.55, 1.1, 0.3, 0.3, 2.2, '#7A4B2A'],
				[-0.45, 5.4, 0.2, 0.5, 0.5, 0.8, '#7A4B2A'],
				...canopy,
			]}
		/>
	</group>
);

const Roofed: React.FC<{x: number; z: number; w: number; wall: string; h?: number}> = ({x, z, w, wall, h = 4}) => (
	<Vox
		b={[
			[x, h / 2, z, w, h, 5, wall],
			[x, h + 0.35, z, w + 1, 0.7, 6, '#E0652B'],
			[x, h + 1.0, z, w - 0.5, 0.7, 4.6, '#D2561F'],
			[x, h + 1.6, z, w - 2, 0.6, 3.4, '#E0652B'],
			[x - w * 0.22, 1.4, z + 2.52, 1.2, 2.2, 0.1, '#5B3B22'],
			[x + w * 0.2, 2.4, z + 2.52, 1.2, 1.2, 0.1, '#7DB7D8'],
		]}
	/>
);
export const Background: React.FC = () => (
	<>
		<Roofed x={-17} z={-27} w={7} wall="#F1E4C8" />
		<Roofed x={-6} z={-30} w={6} wall="#E9C99E" h={3.6} />
		<Roofed x={14} z={-28} w={7} wall="#EBD7B8" />
		<Roofed x={25} z={-30} w={6} wall="#F0C8A0" />
		{/* warung kecil */}
		<Vox
			b={[
				[4, 1.4, -26, 4.4, 2.8, 3, '#C9A26B'],
				[4, 3.0, -24.3, 5, 0.25, 1.4, '#D8322A'],
				[2.5, 3.0, -24.3, 1.0, 0.26, 1.4, '#FFFFFF'],
				[5.5, 3.0, -24.3, 1.0, 0.26, 1.4, '#FFFFFF'],
				[4, 1.0, -24.4, 3.4, 0.8, 0.5, '#8B6238'],
			]}
		/>
		<mesh position={[-30, 16, -70]}>
			<boxGeometry args={[7, 7, 1]} />
			<meshBasicMaterial color="#FFE7A8" fog={false} />
		</mesh>
	</>
);

export const World: React.FC<{noCrowd?: boolean; t?: number}> = ({noCrowd, t = 0}) => (
	<>
		<Lights />
		<Ground />
		<Goal />
		<Tree />
		<Background />
		{!noCrowd && <Crowd t={t} />}
	</>
);

const KIDS: {spec: Spec; pos: V3; ry: number}[] = [
	{spec: makeKid('#E7A33A', '#14100E', '#C98A5E'), pos: [-8.5, 0, -1], ry: 1.2},
	{spec: makeKid('#8A5BC4', '#4A2A12', '#D6A070'), pos: [-9.8, 0, -3.2], ry: 1.1},
	{spec: makeKid('#3AA77A', '#14100E', '#B67A4C'), pos: [-8.6, 0, -5.4], ry: 1.3},
	{spec: makeKid('#E85D8A', '#14100E', '#D09468'), pos: [6.8, 0, -1.5], ry: -1.2},
	{spec: makeKid('#4F7FE0', '#2A1A10', '#C48858'), pos: [6.5, 0, -4], ry: -1.1},
	{spec: makeKid('#E0742E', '#14100E', '#B97B4D'), pos: [-10.5, 0, -7.5], ry: 1.0},
];
export const Crowd: React.FC<{t: number}> = ({t}) => (
	<>
		{KIDS.map((k, i) => {
			const hop = t > 0 ? Math.max(0, Math.sin(t * 5 + i * 1.7)) * 0.25 : 0;
			const pose: Pose = {
				x: k.pos[0],
				y: hop,
				z: k.pos[2],
				ry: k.ry,
				sc: 0.78,
				armP: [0, 0.2 + hop],
				armM: [0, 0.2 + hop],
			};
			return <Character key={i} spec={k.spec} pose={pose} frame={Math.round(t * 30)} />;
		})}
	</>
);

export const Ball: React.FC<{p: V3; r?: V3; s?: number}> = ({p, r = [0, 0, 0], s = 1}) => (
	<group position={p} rotation={new THREE.Euler(r[0], r[1], r[2])} scale={s}>
		<Vox
			b={[
				[0, 0, 0, 0.56, 0.56, 0.56, '#F4F4F0'],
				[0, 0, 0.285, 0.22, 0.22, 0.03, '#17171A'],
				[0, 0, -0.285, 0.22, 0.22, 0.03, '#17171A'],
				[0.285, 0, 0, 0.03, 0.22, 0.22, '#17171A'],
				[-0.285, 0, 0, 0.03, 0.22, 0.22, '#17171A'],
				[0, 0.285, 0, 0.22, 0.03, 0.22, '#17171A'],
				[0, -0.285, 0, 0.22, 0.03, 0.22, '#17171A'],
				[0.2, 0.2, 0.285, 0.12, 0.12, 0.03, '#17171A'],
				[-0.2, -0.2, 0.285, 0.12, 0.12, 0.03, '#17171A'],
			]}
		/>
	</group>
);

// Daun / debu balok yang melayang
export const Floaters: React.FC<{t: number; center: V3; spread: V3; n?: number; colors: string[]; seed?: number}> = ({
	t,
	center,
	spread,
	n = 26,
	colors,
	seed = 3,
}) => {
	const r = mulberry(seed);
	const items: B[] = [];
	for (let i = 0; i < n; i++) {
		const ph = r() * 6.28;
		const sp = 0.3 + r() * 0.6;
		const sz = 0.08 + r() * 0.16;
		items.push([
			center[0] + (r() - 0.5) * spread[0] + Math.sin(t * sp + ph) * 0.5,
			center[1] + (r() - 0.5) * spread[1] + Math.cos(t * sp * 1.3 + ph) * 0.3 - ((t * 0.25 + r()) % 1) * 0.4,
			center[2] + (r() - 0.5) * spread[2] + Math.sin(t * sp * 0.8 + ph) * 0.4,
			sz,
			sz,
			sz,
			colors[i % colors.length],
		]);
	}
	return <Vox b={items} shadow={false} />;
};

// Debu "poof" saat mendarat / menendang
export const Poof: React.FC<{p: V3; t: number; t0: number; color?: string}> = ({p, t, t0, color = '#D9B98A'}) => {
	const k = (t - t0) / 0.7;
	if (k < 0 || k > 1) return null;
	const items: B[] = [];
	const r = mulberry(11);
	for (let i = 0; i < 9; i++) {
		const a = (i / 9) * Math.PI * 2;
		const dist = k * (0.8 + r() * 0.7);
		const sz = (0.3 + r() * 0.25) * (1 - k * 0.8);
		items.push([p[0] + Math.cos(a) * dist, p[1] + 0.2 + k * 0.5 * r(), p[2] + Math.sin(a) * dist, sz, sz, sz, color]);
	}
	return <Vox b={items} shadow={false} />;
};
