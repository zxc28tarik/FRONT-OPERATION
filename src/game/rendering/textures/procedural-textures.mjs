import { createTextureRandom, textureHash2D } from './texture-random.mjs';
import { paintSurfaceDetails } from './surface-details.mjs';
import { createTextureMaps } from './texture-maps.mjs';
      // =========================================================================
      // 4. PROCEDURAL TEXTURES 1C (512x512 MULTI-LAYER + BUMP MAPS)
      // =========================================================================
      function createProceduralTextureFactory({document,THREE,renderer}){
      function makeProceduralTextureSet(type, repeatX = 1, repeatY = 1) {
    const size = 512;
    const diffCanvas = document.createElement('canvas');
    diffCanvas.width = size;
    diffCanvas.height = size;
    const ctx = diffCanvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bctx = bumpCanvas.getContext('2d');

    const rand = createTextureRandom(type);
    const hash2D = textureHash2D;

    const clampByte = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);

    // Precompute periodic trigonometric lookup tables (zero UV seam tiling)
    const sinU1 = new Float32Array(size);
    const cosU1 = new Float32Array(size);
    const sinU2 = new Float32Array(size);
    const cosU3 = new Float32Array(size);
    const twoPi = Math.PI * 2;
    for (let i = 0; i < size; i++) {
      const a = (i / size) * twoPi;
      sinU1[i] = Math.sin(a);
      cosU1[i] = Math.cos(a);
      sinU2[i] = Math.sin(a * 2 + 0.7);
      cosU3[i] = Math.cos(a * 3 + 1.3);
    }

    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    const bImgData = bctx.createImageData(size, size);
    const bData = bImgData.data;

    // Pass 1: Fast per-pixel multi-scale seamless tonal clouds, micro-grain & relief
    for (let y = 0; y < size; y++) {
      const sv1 = sinU1[y];
      const cv1 = cosU1[y];
      const sv2 = sinU2[y];
      const cv3 = cosU3[y];

      for (let x = 0; x < size; x++) {
        const idx = (y * size + x) << 2;
        const su1 = sinU1[x];
        const cu1 = cosU1[x];
        const su2 = sinU2[x];
        const cu3 = cosU3[x];

        // Seamless multi-frequency macro tonal cloud (-1 .. +1)
        const cloudA = (su1 * cv1 + cu1 * sv2) * 0.5;
        const cloudB = (su2 * cv3 + cu3 * sv1) * 0.5;
        const macro = cloudA * 0.65 + cloudB * 0.35;

        const gFine = hash2D(x, y, 1) - 0.5;
        const gMed = hash2D(x >> 1, y >> 1, 7) - 0.5;
        const gCoarse = hash2D(x >> 3, y >> 3, 19) - 0.5;

        let r = 128, g = 128, b = 128, bh = 128;

        if (type === 'concrete' || type === 'concrete_weathered') {
          const isW = type === 'concrete_weathered';
          const baseR = isW ? 108 : 124;
          const baseG = isW ? 113 : 129;
          const baseB = isW ? 119 : 136;

          const mineralShift = macro * (isW ? 14 : 10) + gCoarse * (isW ? 12 : 8);
          const pore = gFine * 16 + gMed * 10;
          const warmTint = cloudB * 4;

          r = baseR + mineralShift + pore + warmTint;
          g = baseG + mineralShift + pore + warmTint * 0.5;
          b = baseB + mineralShift + pore - warmTint * 0.6;
          bh = 128 + gFine * 36 + gMed * 24 + macro * 14;
        } else if (type === 'asphalt') {
          const roadBand = macro * 9 + gCoarse * 8;
          const stone = gFine * 26 + gMed * 16;
          const glint = gFine > 0.44 ? 16 : 0;

          r = 53 + roadBand + stone + glint;
          g = 57 + roadBand + stone + glint;
          b = 63 + roadBand + stone + glint + 2;
          bh = 124 + gFine * 58 + gMed * 30 + macro * 10;
        } else if (type.startsWith('container_')) {
          const baseR = type === 'container_red' ? 138 : type === 'container_blue' ? 42 : 112;
          const baseG = type === 'container_red' ? 46 : type === 'container_blue' ? 76 : 72;
          const baseB = type === 'container_red' ? 46 : type === 'container_blue' ? 116 : 49;

          // Trapezoidal vertical corrugation rib profile (32px period)
          const ribPos = x & 31;
          let shade = 0;
          let ribH = 128;
          if (ribPos < 9) {
            shade = 14;
            ribH = 212;
          } else if (ribPos < 15) {
            const t = (ribPos - 9) / 6;
            shade = 14 - t * 38;
            ribH = 212 - t * 148;
          } else if (ribPos < 25) {
            shade = -24;
            ribH = 64;
          } else {
            const t = (ribPos - 25) / 7;
            shade = -24 + t * 38;
            ribH = 64 + t * 148;
          }

          const fade = macro * 9 + gCoarse * 6 + gFine * 7;
          r = baseR + shade + fade;
          g = baseG + shade * 0.92 + fade;
          b = baseB + shade * 0.88 + fade;
          bh = ribH + gFine * 14;
        } else if (type === 'steel') {
          const brush = (hash2D(x >> 3, y, 3) - 0.5) * 14 + gFine * 7;
          const patina = macro * 10 + gCoarse * 6;
          r = 74 + brush + patina;
          g = 82 + brush + patina;
          b = 93 + brush + patina + 3;
          bh = 128 + brush * 1.4 + macro * 10;
        } else if (type === 'wood') {
          const plankIdx = Math.min(5, Math.floor(y / 85.34));
          const plankTint = ((plankIdx * 37) % 11) - 5;
          const fiberWave = Math.sin((y / size) * twoPi * 16 + macro * 3.8 + plankIdx * 1.7);
          const fiberStreak = (hash2D(x >> 4, y, 11) - 0.5) * 14;
          const grain = fiberWave * 11 + fiberStreak + gFine * 6;

          r = 118 + plankTint * 1.6 + grain;
          g = 86 + plankTint * 1.1 + grain * 0.78;
          b = 56 + plankTint * 0.7 + grain * 0.52;
          bh = 128 + fiberWave * 22 + fiberStreak * 1.2 + gFine * 12;
        } else if (type === 'sandbag') {
          const course = Math.floor(y / 128);
          const localY = (y % 128) / 128;
          const offsetX = (course & 1) ? 128 : 0;
          const localX = ((x + offsetX) % 256) / 256;

          // Smooth pillowed sandbag dome relief
          const archX = Math.sin(localX * Math.PI);
          const archY = Math.sin(localY * Math.PI);
          const pillow = Math.pow(Math.max(0, archX * archY), 0.52);

          // Woven burlap warp & weft fibers
          const warp = ((x & 3) === 0) ? 7 : ((x & 3) === 2 ? -5 : 0);
          const weft = ((y & 3) === 0) ? 7 : ((y & 3) === 2 ? -5 : 0);
          const weave = (((x >> 2) + (y >> 2)) & 1) ? warp : weft;

          const topLight = (0.5 - localY) * 18;
          const creviceShadow = (pillow - 0.55) * 44;
          const dirt = macro * 8 + gFine * 9 + gCoarse * 6;

          r = 136 + creviceShadow + topLight + weave + dirt;
          g = 122 + creviceShadow * 0.96 + topLight * 0.92 + weave + dirt * 0.95;
          b = 95 + creviceShadow * 0.90 + topLight * 0.80 + weave * 0.85 + dirt * 0.85;
          bh = 52 + pillow * 165 + weave * 2.4 + gFine * 14;
        } else if (type === 'hazard') {
          const diag = (x + y) & 63;
          const isYellow = diag < 32;
          const edgeDist = Math.min(diag % 32, 32 - (diag % 32));
          const crispBevel = edgeDist < 2 ? -10 : 0;
          const wear = macro * 7 + gFine * 8;

          if (isYellow) {
            r = 216 + wear + crispBevel;
            g = 156 + wear * 0.85 + crispBevel;
            b = 26 + wear * 0.4;
            bh = 134 + gFine * 14 + crispBevel * 2;
          } else {
            r = 29 + wear * 0.6 - crispBevel * 0.5;
            g = 33 + wear * 0.6 - crispBevel * 0.5;
            b = 39 + wear * 0.6 - crispBevel * 0.5;
            bh = 122 + gFine * 12;
          }
        } else {
          r = 120 + macro * 10 + gFine * 10;
          g = 124 + macro * 10 + gFine * 10;
          b = 130 + macro * 10 + gFine * 10;
          bh = 128 + gFine * 24;
        }

        data[idx] = clampByte(r);
        data[idx + 1] = clampByte(g);
        data[idx + 2] = clampByte(b);
        data[idx + 3] = 255;

        const bByte = clampByte(bh);
        bData[idx] = bByte;
        bData[idx + 1] = bByte;
        bData[idx + 2] = bByte;
        bData[idx + 3] = 255;
      }
    }

    ctx.putImageData(imgData, 0, 0);
    bctx.putImageData(bImgData, 0, 0);

    paintSurfaceDetails({type,size,ctx,bctx,rand,twoPi});

    return createTextureMaps({THREE,renderer,diffCanvas,bumpCanvas,repeatX,repeatY});
  }

      return makeProceduralTextureSet;
      }

export { createProceduralTextureFactory };
