import React from 'react';
import {Img, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {ProductProps} from '../compositions/ProductShowcase';
export const ProductImage: React.FC<{product:ProductProps;large?:boolean}> = ({product,large=false}) => {
  const frame=useCurrentFrame(); const scale=interpolate(frame,[0,100],[1,1.07],{extrapolateRight:'clamp'});
  const style:React.CSSProperties={width:large?820:700,height:large?920:760,objectFit:'contain',borderRadius:42,transform:`scale(${scale})`,background:'linear-gradient(145deg,#273653,#121a2b)'};
  return product.imageUrl ? <Img src={product.imageUrl} style={style}/> : <div style={{...style,display:'flex',alignItems:'center',justifyContent:'center',color:'#aebbd1',fontSize:38}}>PRODUCT IMAGE</div>;
};
export const FadeUp:React.FC<{children:React.ReactNode;delay?:number}> = ({children,delay=0}) => {
  const frame=useCurrentFrame(); const {fps}=useVideoConfig();
  const v=spring({frame:Math.max(0,frame-delay),fps,config:{damping:18,stiffness:110}});
  return <div style={{opacity:v,transform:`translateY(${(1-v)*48}px)`}}>{children}</div>;
};
export const SceneBase:React.FC<{children:React.ReactNode}> = ({children}) => <div style={{width:'100%',height:'100%',padding:'100px 76px',boxSizing:'border-box',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:42,background:'radial-gradient(circle at 50% 25%,#263858 0%,#111a2c 42%,#090e19 100%)'}}>{children}</div>;
