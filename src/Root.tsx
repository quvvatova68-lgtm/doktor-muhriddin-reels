import React from 'react';
import {Composition} from 'remotion';
import {Intro} from './Intro';
import {Explainer} from './explainer/Explainer';
import {ExplainerV2} from './explainer/ExplainerV2';
import {ReelV} from './explainer/ReelV';
import {ReelV3} from './explainer/ReelV3';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={90} fps={30} width={1920} height={1080}
      defaultProps={{title: 'PLOMBA TUSHDI', sub: "Og'riq yo'q — demak hammasi joyidami?"}} />
    <Composition id="IntroVertical" component={Intro} durationInFrames={90} fps={30} width={1080} height={1920}
      defaultProps={{title: 'PLOMBA TUSHDI', sub: "Og'riq yo'q — demak hammasi joyidami?"}} />
    <Composition id="Explainer" component={Explainer} durationInFrames={882} fps={30} width={1920} height={1080} />
    <Composition id="ExplainerV2" component={ExplainerV2} durationInFrames={882} fps={30} width={1920} height={1080} />
    <Composition id="ReelV3" component={ReelV3} durationInFrames={882} fps={30} width={1080} height={1920} />
    <Composition id="ReelV" component={ReelV} durationInFrames={882} fps={30} width={1080} height={1920} />
  </>
);
