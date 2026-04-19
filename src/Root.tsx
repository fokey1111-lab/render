import React from 'react';
import {Composition} from 'remotion';
import AnimatedSlide, {config} from './AnimatedSlide';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AVCBlue"
        component={AnimatedSlide}
        durationInFrames={config.durationInFrames}
        fps={config.fps}
        width={config.width}
        height={config.height}
      />
    </>
  );
};
