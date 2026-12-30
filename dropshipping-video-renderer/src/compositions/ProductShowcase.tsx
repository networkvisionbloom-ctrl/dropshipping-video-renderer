import React from 'react';
import {AbsoluteFill, Audio, Sequence} from 'remotion';
import {z} from 'zod';
import {IntroScene} from '../scenes/IntroScene';
import {DetailsScene} from '../scenes/DetailsScene';
import {ShowcaseScene} from '../scenes/ShowcaseScene';
import {CtaScene} from '../scenes/CtaScene';

export const productSchema = z.object({
  title: z.string(), category: z.string(), price: z.number(), currency: z.string(),
  sizes: z.array(z.string()), storeName: z.string(), ctaText: z.string(),
  imageUrl: z.string().optional(), voiceFile: z.string().optional(), musicFile: z.string().optional()
});
export type ProductProps = z.infer<typeof productSchema>;
export const defaultProduct: ProductProps = {
  title: 'Full Sleeve Shirt', category: 'স্টাইলিশ শার্ট', price: 456, currency: '৳',
  sizes: ['M','L','XL','XXL'], storeName: 'Your Store', ctaText: 'অর্ডার করতে ভিজিট করুন',
  imageUrl: '', voiceFile: '', musicFile: ''
};
export const ProductShowcase: React.FC<ProductProps> = (p) => (
  <AbsoluteFill style={{backgroundColor:'#0b1020',color:'#fff',fontFamily:'Arial, sans-serif'}}>
    <Sequence from={0} durationInFrames={90}><IntroScene product={p}/></Sequence>
    <Sequence from={90} durationInFrames={120}><DetailsScene product={p}/></Sequence>
    <Sequence from={210} durationInFrames={120}><ShowcaseScene product={p}/></Sequence>
    <Sequence from={330} durationInFrames={90}><CtaScene product={p}/></Sequence>
    {p.musicFile ? <Audio src={p.musicFile} volume={0.16}/> : null}
    {p.voiceFile ? <Audio src={p.voiceFile} volume={1}/> : null}
  </AbsoluteFill>
);
