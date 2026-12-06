import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {FPS} from './anim';
import {Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8} from './scenes';

// Durasi per scene (detik) sesuai PDF: 4 + 6 + 7 + 6 + 6 + 8 + 7 + 8 = 52 dtk
export const SCENES = [
	{C: Scene1, sec: 4},
	{C: Scene2, sec: 6},
	{C: Scene3, sec: 7},
	{C: Scene4, sec: 6},
	{C: Scene5, sec: 6},
	{C: Scene6, sec: 8},
	{C: Scene7, sec: 7},
	{C: Scene8, sec: 8},
];
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.sec * FPS, 0);

export const PenaltiVideo: React.FC = () => {
	let from = 0;
	return (
		<AbsoluteFill style={{backgroundColor: '#FFD9A8'}}>
			{SCENES.map(({C, sec}, i) => {
				const f = from;
				from += sec * FPS;
				return (
					<Sequence key={i} from={f} durationInFrames={sec * FPS} name={`Scene ${i + 1}`}>
						<C />
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};
