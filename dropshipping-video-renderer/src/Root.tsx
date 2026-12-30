import React from 'react';
import {Composition} from 'remotion';
import {ProductShowcase, productSchema, defaultProduct} from './compositions/ProductShowcase';
export const RemotionRoot: React.FC = () => <Composition id="ProductShowcase" component={ProductShowcase} durationInFrames={420} fps={30} width={1080} height={1920} schema={productSchema} defaultProps={defaultProduct} />;
