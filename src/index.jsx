import React from 'react';
import {AbsoluteFill, Composition, interpolate, registerRoot, useCurrentFrame} from 'remotion';

function TitleCard({title, subtitle}) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
  return <AbsoluteFill style={{backgroundColor:'#faf8f3', color:'#171717', justifyContent:'center', padding:80, fontFamily:'sans-serif'}}>
    <div style={{opacity, overflowWrap:'anywhere'}}>
      <div style={{fontSize:36, letterSpacing:5, color:'#555'}}>K-GENRE</div>
      <div style={{fontSize:78, fontWeight:700, marginTop:24}}>{title}</div>
      <div style={{fontSize:40, marginTop:32}}>{subtitle}</div>
    </div>
  </AbsoluteFill>;
}
function Root() {
  return <Composition id="TitleCard" component={TitleCard} width={1080} height={1920}
    fps={30} durationInFrames={150}
    defaultProps={{title:'K-GENRE', subtitle:'Local render sample', seconds:5}}
    calculateMetadata={({props})=>({durationInFrames:Math.round(props.seconds*30)})}/>;
}
registerRoot(Root);
