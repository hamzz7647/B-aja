import React from 'react';
import * as THREE from 'three';

// [x, y, z, w, h, d, color]  (posisi = titik tengah balok)
export type B = [number, number, number, number, number, number, string];
export type V3 = [number, number, number];

const geo = new THREE.BoxGeometry(1, 1, 1);
const mats = new Map<string, THREE.MeshStandardMaterial>();
const mat = (c: string) => {
	let m = mats.get(c);
	if (!m) {
		m = new THREE.MeshStandardMaterial({color: c, roughness: 0.78, metalness: 0});
		mats.set(c, m);
	}
	return m;
};

export const Vox: React.FC<{b: B[]; shadow?: boolean}> = ({b, shadow = true}) => (
	<>
		{b.map(([x, y, z, w, h, d, c], i) => (
			<mesh
				key={i}
				position={[x, y, z]}
				scale={[w, h, d]}
				geometry={geo}
				material={mat(c)}
				castShadow={shadow}
				receiveShadow
			/>
		))}
	</>
);

// Font piksel 3x5 untuk angka di jersey
const DIG: Record<string, string[]> = {
	'1': ['010', '110', '010', '010', '111'],
	'0': ['111', '101', '101', '101', '111'],
};
export const numberBoxes = (
	txt: string,
	y: number,
	z: number,
	px = 0.17,
	color = '#FFFFFF'
): B[] => {
	const out: B[] = [];
	const total = txt.length * 4 - 1;
	[...txt].forEach((ch, ci) => {
		DIG[ch].forEach((row, ry) => {
			[...row].forEach((v, rx) => {
				if (v === '1') {
					const gx = ci * 4 + rx - (total - 1) / 2;
					out.push([gx * px, y - ry * px, z, px, px, 0.06, color]);
				}
			});
		});
	});
	return out;
};

export const mulberry = (seed: number) => {
	let a = seed;
	return () => {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
};
