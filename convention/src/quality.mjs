export const QUALITY={
  high:{dpr:1.75,reflection:.5,screenHz:12,textureEdge:1024,draws:260,triangles:450000,textureMiB:96},
  standard:{dpr:1.25,reflection:.35,screenHz:8,textureEdge:512,draws:220,triangles:320000,textureMiB:64},
  low:{dpr:1,reflection:.25,screenHz:4,textureEdge:256,draws:180,triangles:220000,textureMiB:40},
};
// Small portrait viewports are gated even when a device reports a mouse pointer.
export const phonePortrait=()=>matchMedia('(max-width: 600px) and (orientation: portrait)').matches;
