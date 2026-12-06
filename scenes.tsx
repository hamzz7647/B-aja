import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {Character, BAYU, RAKA, DIMAS, SARI, Pose} from './characters';
import {Ball, Floaters, Poof, SPOT, BALL_STUCK, GZ} from './world';
import {Shell, kf, sw, between, speaking, FPS} from './anim';

const PI = Math.PI;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// ======================= SCENE 1 — Hook: bola di titik putih (4 dtk) =======================
export const Scene1: React.FC = () => (
	<Shell
		scene={1}
		cam={[
			{t: 0, p: [0.6, 0.7, 1.0], l: [0, 0.35, -3]},
			{t: 4, p: [0.35, 0.55, 0.0], l: [0.1, 0.4, -3]},
		]}
	>
		{(t, f) => {
			const walking = between(t, 1.5, 2.6);
			const gait = walking ? sw(t, 2.2, 0.6) : 0;
			const tap = kf(t, [[2.6, 0], [2.85, 0.7], [3.2, 0.7], [3.6, 0]], true);
			const raka: Pose = {
				x: kf(t, [[1.5, 2.3], [2.6, 0.5]]),
				z: -2.4,
				ry: -PI / 2,
				legP: gait + tap,
				legM: -gait,
				armP: [-gait * 0.8, 0.1],
				armM: [gait * 0.8, 0.1],
				expr: {mouth: 'smirk'},
			};
			return (
				<>
					<Ball p={SPOT} />
					<Character spec={RAKA} pose={raka} frame={f} />
				</>
			);
		}}
	</Shell>
);

// ======================= SCENE 2 — Lapangan penentu (6 dtk) =======================
export const Scene2: React.FC = () => (
	<Shell
		scene={2}
		cam={[
			{t: 0, p: [0, 8, 24], l: [0, 1.6, -3]},
			{t: 6, p: [0, 3.8, 20], l: [0, 2.0, -3]},
		]}
		overlay={
			<div
				style={{
					position: 'absolute',
					top: 150,
					left: 0,
					right: 0,
					textAlign: 'center',
					fontFamily: 'Arial Black, Arial, sans-serif',
					fontSize: 96,
					fontWeight: 900,
					color: '#FFF',
					WebkitTextStroke: '10px #1A1210',
					paintOrder: 'stroke fill',
				}}
			>
				3 - 3
			</div>
		}
	>
		{(t, f) => {
			const point = kf(t, [[0, 0.08], [2, 0.08], [2.8, 2.7], [4.0, 2.7], [4.6, 1.5]], true);
			const dimas: Pose = {
				x: -1.9,
				z: 3.2,
				ry: 0.3,
				bodyY: Math.abs(sw(t, 1.5, 0.05)),
				armP: [0, point],
				armM: [0, 0.1],
				hy: -0.2,
				expr: {mouth: 'flat', talk: speaking(2, t, 'Dimas')},
			};
			const happy = t > 4 ? 1 : 0.4;
			const sari: Pose = {
				x: 1.9,
				z: 3.0,
				ry: -0.3,
				y: Math.abs(sin7(t)) * 0.45 * happy,
				armP: [0, mix(0.4, 2.4, clamp01((t - 3.8) / 0.4))],
				armM: [0, mix(0.4, 2.4, clamp01((t - 3.8) / 0.4))],
				pony: sw(t, 2, 0.15),
				expr: {mouth: 'open', eye: 1.2},
			};
			const bayu: Pose = {
				x: 0,
				z: GZ + 0.7,
				ry: 0,
				bodyY: -0.05,
				armP: [0.4, 0.5],
				armM: [0.4, 0.5],
				expr: {mouth: 'flat', sweat: true},
			};
			return (
				<>
					<Ball p={SPOT} />
					<Character spec={DIMAS} pose={dimas} frame={f} />
					<Character spec={SARI} pose={sari} frame={f} />
					<Character spec={BAYU} pose={bayu} frame={f} />
				</>
			);
		}}
	</Shell>
);
const sin7 = (t: number) => Math.sin(t * 7);

// ======================= SCENE 3 — Raka pamer (7 dtk) =======================
export const Scene3: React.FC = () => (
	<Shell
		scene={3}
		fov={38}
		cam={[
			{t: 0, p: [1.6, 1.0, 10.6], l: [0, 2.3, 0]},
			{t: 7, p: [-1.2, 1.2, 10.4], l: [0, 2.4, 0]},
		]}
	>
		{(t, f) => {
			const waving = between(t, 2.3, 3.9);
			const tilt = kf(t, [[1.8, 0], [2.4, -0.3], [3.8, -0.3], [4.4, 0]], true);
			const raka: Pose = {
				x: 0,
				z: 0,
				ry: 0,
				cross: !waving,
				bodyY: between(t, 6, 7) ? Math.sin(((t - 6) / 1) * PI) * 0.12 : 0,
				armP: [0.3, waving ? 0.9 + sw(t, 2.5, 0.3) : 0.1],
				armM: [0, 0.1],
				hx: tilt,
				hz: waving ? sw(t, 1, 0.08) : 0,
				expr: {
					mouth: 'smirk',
					brow: 0.28,
					lift: [kf(t, [[0, 0], [0.5, 0.14]]), 0],
					talk: speaking(3, t, 'Raka'),
				},
			};
			const stomp = between(t, 4, 6) ? Math.max(0, sw(t, 2, 1)) : 0;
			const sari: Pose = {
				x: -3.3,
				z: -3.6,
				ry: 0.55,
				y: stomp * 0.12,
				legP: stomp * 0.5,
				armP: [0.2, 0.35],
				armM: [0.2, 0.35],
				pony: sw(t, 2, 0.1),
				expr: {mouth: speaking(3, t, 'Sari') ? 'open' : 'puff', talk: speaking(3, t, 'Sari'), brow: 0.4, eye: 0.95},
			};
			return (
				<>
					<Ball p={[1.1, 0.28, 0.9]} />
					<Character spec={RAKA} pose={raka} frame={f} />
					<Character spec={SARI} pose={sari} frame={f} />
				</>
			);
		}}
	</Shell>
);

// ======================= SCENE 4 — Bayu gugup (6 dtk) =======================
export const Scene4: React.FC = () => (
	<Shell
		scene={4}
		fov={36}
		cam={[
			{t: 0, p: [0, 2.5, -0.6], l: [0, 2.2, -8.2]},
			{t: 6, p: [0, 2.5, -2.3], l: [0, 2.2, -8.2]},
		]}
	>
		{(t, f) => {
			const gulp = between(t, 0.6, 1.8) ? 0.1 * Math.sin((t - 0.6) * 11) : 0;
			const hx = kf(t, [[0, 0.5], [2, 0.5], [2.6, 0], [5, 0]], true) + gulp;
			const inward = kf(t, [[0, 0.15], [2.8, 0.15], [3.2, -0.3], [3.45, -0.05], [3.7, -0.35], [5, -0.35]]);
			const fwd = kf(t, [[0, 0.5], [3, 1.0], [3.5, 1.3], [5, 1.0]], true);
			const bayu: Pose = {
				x: 0,
				z: -8.2,
				ry: 0,
				bodyY: kf(t, [[5, 0], [5.6, -0.15]], true),
				armP: [fwd, inward],
				armM: [fwd, inward],
				legP: kf(t, [[5, 0], [5.6, 0.2]]),
				legM: kf(t, [[5, 0], [5.6, -0.1]]),
				hx,
				expr: {
					mouth: between(t, 2, 3) ? 'open' : 'flat',
					talk: between(t, 2, 3),
					eye: kf(t, [[0, 1.25], [3, 1.25], [3.5, 0.8]]),
					brow: kf(t, [[0, -0.18], [2.8, -0.18], [3.4, 0.45]]),
					sparkle: t < 2.6,
					sweat: t > 0.5,
				},
			};
			return <Character spec={BAYU} pose={bayu} frame={f} />;
		}}
	</Shell>
);

// ======================= SCENE 5 — Sebelum tendangan (6 dtk) =======================
export const Scene5: React.FC = () => (
	<Shell
		scene={5}
		cam={[
			{t: 0, p: [-1.4, 1.2, 12], l: [0, 1.6, -8]},
			{t: 6, p: [-1.3, 1.2, 11.3], l: [0, 1.6, -8]},
		]}
	>
		{(t, f) => {
			const back = clamp01(t / 2);
			const stepping = t < 2;
			const gait = stepping ? sw(t, 2.5, 0.55) : 0;
			const crack = between(t, 2, 3) ? sw(t, 3, 0.25) : 0;
			const raka: Pose = {
				x: mix(-0.8, -2.0, back),
				z: mix(-2.6, 1.4, back),
				ry: PI + crack,
				legP: gait,
				legM: -gait,
				armP: [-gait, 0.15],
				armM: [gait, 0.15],
				hy: crack,
				expr: {mouth: 'smirk', brow: 0.3, lift: [0.12, 0]},
			};
			const whistleUp = kf(t, [[3, 0], [3.6, 2.2]], true);
			const blow = between(t, 4.8, 5.8);
			const dimas: Pose = {
				x: 3.3,
				z: -1.2,
				ry: -1.2,
				armP: [whistleUp, 0.25],
				armM: [0, 0.15],
				hx: blow ? -0.12 : 0,
				expr: {mouth: blow ? 'puff' : 'flat', brow: 0.3},
			};
			const bayu: Pose = {
				x: 0,
				y: Math.abs(sw(t, 3, 0.08)),
				z: GZ + 0.75,
				ry: 0,
				bodyY: -0.12,
				armP: [0.5, 0.55],
				armM: [0.5, 0.55],
				legP: 0.15,
				legM: -0.15,
				expr: {mouth: 'flat', brow: 0.2, eye: 1.2, sweat: true},
			};
			return (
				<>
					<Ball p={SPOT} />
					<Character spec={RAKA} pose={raka} frame={f} />
					<Character spec={DIMAS} pose={dimas} frame={f} />
					<Character spec={BAYU} pose={bayu} frame={f} />
					<Floaters t={t} center={[-1, 0.8, -1]} spread={[6, 1.6, 6]} colors={['#E8D2A0', '#D9B98A']} n={20} />
				</>
			);
		}}
	</Shell>
);

// ======================= SCENE 6 — Tangkisan! (8 dtk) =======================
const P1: [number, number, number] = [2.0, 3.2, -8.4]; // titik sarung tangan kena bola
const CB: [number, number, number] = [2.4, 4.0, -8.85]; // mistar gawang
const ballAt = (t: number): [number, number, number] => {
	if (t < 1.5) return SPOT;
	if (t < 4.5) {
		const k = (t - 1.5) / 3;
		return [mix(SPOT[0], P1[0], k), kf(t, [[1.5, 0.28], [3, 2.0], [4.5, 3.2]]), mix(SPOT[2], P1[2], k)];
	}
	if (t < 5.5) return P1;
	if (t < 5.8) {
		const k = (t - 5.5) / 0.3;
		return [mix(P1[0], CB[0], k), mix(P1[1], CB[1] - 0.1, k), mix(P1[2], CB[2], k)];
	}
	if (t < 7.0) {
		const k = (t - 5.8) / 1.2;
		return [
			mix(CB[0], BALL_STUCK[0], k),
			mix(CB[1], BALL_STUCK[1], k) + 2.8 * Math.sin(PI * k),
			mix(CB[2], BALL_STUCK[2], k),
		];
	}
	return BALL_STUCK;
};

export const Scene6: React.FC = () => (
	<Shell
		scene={6}
		cam={[
			{t: 0, p: [-6, 2.2, 6], l: [-1, 1.3, -1.5]},
			{t: 1.5, p: [6.5, 2.2, 3.5], l: [0.3, 1.2, -4.5]},
			{t: 3, p: [8, 3.0, 0.5], l: [1.5, 2.0, -8]},
			{t: 5, p: [8.5, 3.5, -1], l: [2, 3.0, -8.5]},
			{t: 8, p: [9, 4.5, 0], l: [5, 4.5, -8]},
		]}
		noCrowd
		overlay={<TangkisOverlay />}
	>
		{(t, f) => {
			// Raka berlari lalu menendang
			const running = t < 1.1;
			const g = running ? sw(t, 3, 0.85) : 0;
			const k = clamp01(t / 1.4);
			const kick = running
				? -g
				: kf(t, [[1.1, -0.9], [1.5, 1.1], [2.2, 0.9], [3.2, 0.2]], false);
			const raka: Pose = {
				x: mix(-2.0, -0.3, k),
				z: mix(1.4, -2.3, k),
				ry: PI,
				legM: kick,
				legP: running ? g : kf(t, [[1.1, 0.5], [1.5, -0.3]]),
				armP: [running ? -g : 0.6, 0.5],
				armM: [running ? g : -0.4, 0.5],
				rx: between(t, 1.1, 1.8) ? -0.12 : 0,
				expr:
					t < 3
						? {mouth: 'flat', brow: 0.35, eye: 1}
						: {mouth: 'open', eye: 1.3, brow: -0.2, lift: [0.15, 0.15]},
			};
			// Bayu melompat menangkis
			const bayu: Pose = {
				x: kf(t, [[3, 0], [4.5, 0.95], [7, 1.6]], true),
				y: kf(t, [[3, 0], [4.5, 1.2], [5.5, 1.4], [6.4, 0.2], [7.3, -1.05]], true),
				z: -8.35,
				ry: 0,
				rz: kf(t, [[3, 0], [4.2, -1.2], [5.5, -1.2], [6.4, -0.4], [7.2, 0]], true),
				rx: kf(t, [[6.3, 0], [7.3, 1.45]], true),
				bodyY: t < 3 ? -0.12 : 0,
				armP: [0.3, kf(t, [[0, 0.55], [3, 0.55], [4.0, 2.9], [6, 2.9], [6.8, 0.6]], true)],
				armM: [0.3, kf(t, [[0, 0.55], [3, 0.55], [4.0, 2.9], [6, 2.9], [6.8, 0.6]], true)],
				legP: t < 3 ? 0.15 : 0.5,
				legM: t < 3 ? -0.15 : -0.3,
				expr: {
					mouth: 'open',
					talk: between(t, 3, 4.2),
					eye: 1.3,
					brow: 0.3,
				},
			};
			return (
				<>
					<Ball p={ballAt(t)} r={[t * 3, t * 2, 0]} />
					<Character spec={RAKA} pose={raka} frame={f} />
					<Character spec={BAYU} pose={bayu} frame={f} />
					<Poof p={[CB[0], CB[1] - 0.3, CB[2] + 0.3]} t={t} t0={5.8} color="#FFD84A" />
					<Poof p={[2.6, 0, -8.4]} t={t} t0={7.2} />
					<Poof p={[-0.3, 0, -2.9]} t={t} t0={1.5} />
				</>
			);
		}}
	</Shell>
);

// Teks "TANGKIS!" ditambahkan sebagai overlay (bukan di dalam render 3D)
export const TangkisOverlay: React.FC = () => {
	const t = useCurrentFrame() / FPS;
	if (!between(t, 4.5, 5.9)) return null;
	const s = interpolate(t - 4.5, [0, 0.18, 0.3], [0.4, 1.25, 1], {extrapolateRight: 'clamp'});
	return (
		<div
			style={{
				position: 'absolute',
				top: 330,
				left: 0,
				right: 0,
				textAlign: 'center',
				fontFamily: 'Arial Black, Arial, sans-serif',
				fontWeight: 900,
				fontSize: 170,
				color: '#FFD21F',
				WebkitTextStroke: '16px #1A1210',
				paintOrder: 'stroke fill',
				transform: `scale(${s}) rotate(-6deg)`,
			}}
		>
			TANGKIS!
		</div>
	);
};

// ======================= SCENE 7 — Sorak sorai (7 dtk) =======================
export const Scene7: React.FC = () => (
	<Shell
		scene={7}
		sway={0.06}
		cam={[
			{t: 0, p: [0, 2.6, 4.2], l: [0, 1.9, -6]},
			{t: 7, p: [0, 2.6, 3.4], l: [0, 2.0, -6.2]},
		]}
	>
		{(t, f) => {
			const shaken = between(t, 2, 4) ? sw(t, 7, 0.07) : 0;
			const shy = kf(t, [[5.8, 0.1], [6.3, 2.6]], true);
			const bayu: Pose = {
				x: 0,
				y: -0.45,
				z: -6,
				ry: 0,
				legP: 1.45,
				legM: 1.45,
				rz: shaken,
				hx: kf(t, [[0, 0.35], [2, 0.35], [2.6, 0]]),
				armP: t < 6 ? [1.9, 0.12] : [0.2, shy],
				armM: t < 6 ? [1.9, 0.12] : [0.1, 0.1],
				expr: {
					mouth: t > 6 ? 'smile' : speaking(7, t, 'Bayu') ? 'open' : 'o',
					talk: speaking(7, t, 'Bayu'),
					eye: 1.3,
					sparkle: true,
					brow: -0.15,
				},
			};
			const hop = Math.abs(sw(t, 4, 0.5));
			const arrive = kf(t, [[1.6, -6], [2.3, -1.55]], true);
			const sariCheer = t > 4 ? mix(1.2, 2.6, clamp01((t - 4) / 0.3)) : 1.2;
			const sari: Pose = {
				x: arrive,
				y: t > 1.8 ? hop * 0.7 : 0,
				z: -5.3,
				ry: 0.35,
				armP: t < 4 ? [1.3, -0.2] : [0, sariCheer],
				armM: t < 4 ? [1.3, -0.2] : [0, sariCheer],
				pony: sw(t, 3, 0.2),
				expr: {mouth: 'open', talk: speaking(7, t, 'Sari'), eye: 1.2},
			};
			const raka: Pose = {
				x: 2.4,
				z: -9.4,
				ry: -0.1,
				armP: [0, 0.1],
				armM: [0, 0.1],
				expr: {
					mouth: 'o',
					eye: 1.35,
					brow: -0.1,
					lift: [between(t, 4, 6) ? 0.12 + 0.1 * Math.sin(t * 25) : 0.05, 0.05],
				},
			};
			return (
				<>
					<Character spec={BAYU} pose={bayu} frame={f} />
					<Character spec={SARI} pose={sari} frame={f} />
					<Character spec={RAKA} pose={raka} frame={f} />
					<Floaters t={t} center={[0, 2.6, -5]} spread={[8, 4, 4]} colors={['#6FBF4A', '#9BD65B', '#4C9B3A']} n={34} seed={5} />
				</>
			);
		}}
	</Shell>
);

// ======================= SCENE 8 — Punchline jambu (8 dtk) =======================
export const Scene8: React.FC = () => (
	<Shell
		scene={8}
		cam={[
			{t: 0, p: [5.8, 4.0, 11], l: [6.8, 4.2, -6]},
			{t: 8, p: [5.4, 4.4, 14.5], l: [6.8, 4.2, -6]},
		]}
		noCrowd
	>
		{(t, f) => {
			const lookUp = kf(t, [[0, -0.55], [4, -0.55], [4.6, 0]], true);
			const giggle = t > 6 ? Math.abs(sw(t, 3.5, 0.07)) : 0;
			const giggleMouth = t > 6 && sw(t, 3.5, 1) > 0 ? 'open' : 'smile';
			const scratch = kf(t, [[2, 0.1], [2.5, 2.7], [4, 2.7], [4.5, 0.1]], true);
			const dimas: Pose = {
				x: 4.3,
				z: -5,
				ry: 0,
				hx: lookUp,
				hy: between(t, 3, 4.2) ? 0.4 : 0,
				armP: [0, scratch + (between(t, 2.5, 4) ? sw(t, 4, 0.12) : 0)],
				armM: [0, 0.1],
				bodyY: giggle,
				expr: {mouth: t > 6 ? giggleMouth : speaking(8, t, 'Dimas') ? 'open' : 'flat', talk: speaking(8, t, 'Dimas'), brow: 0.2},
			};
			const sari: Pose = {
				x: 5.8,
				z: -5,
				ry: 0,
				hx: lookUp,
				armP: [0, 0.15],
				armM: [0, 0.15],
				bodyY: giggle,
				pony: sw(t, 1, 0.08),
				expr: {mouth: t > 6 ? giggleMouth : 'o', eye: 1.2},
			};
			const bayu: Pose = {
				x: 7.2,
				z: -5,
				ry: 0,
				hx: lookUp,
				armP: [0, between(t, 4, 6.4) ? 1.5 : 0.15],
				armM: [0, 0.15],
				bodyY: giggle,
				expr: {mouth: speaking(8, t, 'Bayu') ? 'open' : 'smile', talk: speaking(8, t, 'Bayu'), eye: 1.1, brow: -0.1},
			};
			const walk = t > 6 ? sw(t, 1.5, 0.45) : 0;
			const raka: Pose = {
				x: kf(t, [[6, 8.4], [8, 8.75]]),
				z: kf(t, [[6, -5], [8, -6.6]]),
				ry: kf(t, [[6, 0], [6.8, 0.7]]),
				hx: t < 4.6 ? lookUp : kf(t, [[4.6, 0], [6.2, 0.45]]),
				bodyY: kf(t, [[5.8, 0], [6.4, -0.12]]),
				legP: walk,
				legM: -walk,
				armP: [0, kf(t, [[7.4, 0.1], [8, 2.4]], true)],
				armM: [0, 0.1],
				expr: {
					mouth: t > 6 ? 'o' : speaking(8, t, 'Raka') ? 'open' : 'flat',
					eye: t > 6 ? 0.6 : 1,
					brow: -0.25,
				},
			};
			return (
				<>
					<Ball p={BALL_STUCK} r={[0.3, 0.5, 0.1]} s={1.35} />
					<Character spec={DIMAS} pose={dimas} frame={f} />
					<Character spec={SARI} pose={sari} frame={f} />
					<Character spec={BAYU} pose={bayu} frame={f} />
					<Character spec={RAKA} pose={raka} frame={f} />
				</>
			);
		}}
	</Shell>
);
