import React from 'react';
import { Composition } from 'remotion';
import { HelloWorld } from './UserVideo';

export const Root: React.FC = () => {
  return (
    <Composition
      id="MyVideo"
      component={HelloWorld}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
