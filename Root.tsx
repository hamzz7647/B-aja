import React from 'react';
import {Composition} from 'remotion';
import {PenaltiVideo, TOTAL_FRAMES} from './Video';
import {FPS, W, H} from './anim';

export const Root: React.FC = () => (
	<Composition
		id="PenaltiTerakhir"
		component={PenaltiVideo}
		durationInFrames={TOTAL_FRAMES}
		fps={FPS}
		width={W}
		height={H}
	/>
);
