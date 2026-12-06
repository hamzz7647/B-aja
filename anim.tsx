import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {V3} from './voxel';
import {World} from './world';

export const FPS = 30;
export const W = 1080;
export const H = 1920;

/** interpolasi keyframe [[t, nilai], ...] dengan clamp */
export const kf = (t: number, pts: [number, number][], ease = false) =>
	interpolate(
		t,
		pts.map((p) => p[0]),
		pts.map((p) => p[1]),
		{
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
			easing: ease ? Easing.inOut(Easing.quad) : Easing.linear,
		}
	);
export const sw = (t: number, hz: number, amp: number, ph = 0) => Math.sin((t * hz + ph) * Math.PI * 2) * amp;
export const between = (t: number, a: number, b: number) => t >= a && t < b;

// ---------------- Dialog & subtitle ----------------
export type Line = {scene: number; from: number; to: number; who: string; text: string; sfx?: boolean};
export const LINES: Line[] = [
	{scene: 1, from: 0.5, to: 3.5, who: 'SFX', text: '(sorak ramai)', sfx: true},
	{scene: 2, from: 2.0, to: 5.0, who: 'Dimas', text: 'Skor imbang 3-3!\nTendangan terakhir, penentu juara!'},
	{scene: 3, from: 0.5, to: 3.5, who: 'Raka', text: 'Santai aja, ini mah\nudah pasti gol.'},
	{scene: 3, from: 3.5, to: 4.8, who: 'Raka', text: 'Kipernya aja segitu.'},
	{scene: 3, from: 4.8, to: 6.3, who: 'Sari', text: 'Raka, jangan gitu dong!'},
	{scene: 4, from: 2.0, to: 4.5, who: 'Bayu', text: '(berbisik) Tenang, Bayu...\nlihat bolanya, bukan lihat Raka.'},
	{scene: 5, from: 4.8, to: 5.8, who: 'Dimas', text: 'Peluit!'},
	{scene: 6, from: 3.0, to: 4.2, who: 'Bayu', text: 'Hyaaaap!'},
	{scene: 7, from: 2.0, to: 4.0, who: 'Sari', text: 'BAYU MENANGKIS!'},
	{scene: 7, from: 4.5, to: 6.5, who: 'Bayu', text: 'Aku... aku bisa?!'},
	{scene: 8, from: 2.0, to: 4.0, who: 'Dimas', text: 'Bolanya nyangkut\ndi pohon jambu...'},
	{scene: 8, from: 4.2, to: 6.0, who: 'Bayu', text: 'Yang nendang yang ambil, kan?'},
	{scene: 8, from: 6.5, to: 8.0, who: 'Raka', text: '...Iya.'},
];
export const speaking = (scene: number, t: number, who: string) =>
	LINES.some((l) => l.scene === scene && l.who === who && !l.sfx && t >= l.from && t < l.to);

export const Subtitles: React.FC<{scene: number; t: number}> = ({scene, t}) => {
	const l = LINES.find((x) => x.scene === scene && t >= x.from && t < x.to);
	if (!l) return null;
	const pop = interpolate(t - l.from, [0, 0.12], [0.85, 1], {extrapolateRight: 'clamp'});
	return (
		<div
			style={{
				position: 'absolute',
				left: 60,
				right: 60,
				bottom: 460, // di atas 20% area bawah yang tertutup tombol aplikasi
				textAlign: 'center',
				fontFamily: 'Arial Black, Arial, sans-serif',
				fontWeight: 900,
				fontSize: 58,
				lineHeight: 1.18,
				color: l.sfx ? '#FFE9A8' : '#FFFFFF',
				fontStyle: l.sfx ? 'italic' : 'normal',
				WebkitTextStroke: '9px #1A1210',
				paintOrder: 'stroke fill',
				whiteSpace: 'pre-line',
				transform: `scale(${pop})`,
			}}
		>
			{l.text}
		</div>
	);
};

// ---------------- Kamera ----------------
export type CamKF = {t: number; p: V3; l: V3};
const Rig: React.FC<{kfs: CamKF[]; t: number; sway: number}> = ({kfs, t, sway}) => {
	const {camera} = useThree();
	const ts = kfs.map((k) => k.t);
	const ease = kfs.length === 2;
	const f = (sel: 'p' | 'l', j: number) =>
		interpolate(t, ts, kfs.map((k) => k[sel][j]), {
			extrapolateLeft: 'clamp',
			extrapolateRight: 'clamp',
			easing: ease ? Easing.inOut(Easing.quad) : Easing.linear,
		});
	camera.position.set(
		f('p', 0) + Math.sin(t * 2.1) * sway,
		f('p', 1) + Math.cos(t * 1.7) * sway * 0.7,
		f('p', 2)
	);
	camera.lookAt(f('l', 0), f('l', 1), f('l', 2));
	return null;
};

export const Shell: React.FC<{
	scene: number;
	cam: CamKF[];
	sway?: number;
	fov?: number;
	noCrowd?: boolean;
	overlay?: React.ReactNode;
	children: (t: number, frame: number) => React.ReactNode;
}> = ({scene, cam, sway = 0, fov = 40, noCrowd, overlay, children}) => {
	const frame = useCurrentFrame();
	const t = frame / FPS;
	return (
		<AbsoluteFill style={{backgroundColor: '#FFD9A8'}}>
			<ThreeCanvas
				width={W}
				height={H}
				shadows
				flat
				camera={{fov, near: 0.1, far: 300, position: cam[0].p}}
			>
				<World t={t} noCrowd={noCrowd} />
				<Rig kfs={cam} t={t} sway={sway} />
				{children(t, frame)}
			</ThreeCanvas>
			{overlay}
			<Subtitles scene={scene} t={t} />
		</AbsoluteFill>
	);
};
