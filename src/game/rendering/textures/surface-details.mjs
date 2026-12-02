      function paintSurfaceDetails({type,size,ctx,bctx,rand,twoPi}){
    // Pass 2: Crisp Architectural Seams, Cracks, Bolts, Weave & Stencils
    if (type === 'concrete' || type === 'concrete_weathered') {
      const isW = type === 'concrete_weathered';
      // 2x2 Cast Concrete Panel Formwork Seams with Bevel Highlight
      const drawSeamH = (sy) => {
        ctx.fillStyle = 'rgba(26, 30, 36, 0.52)';
        ctx.fillRect(0, sy, size, 3);
        ctx.fillStyle = 'rgba(215, 224, 235, 0.14)';
        ctx.fillRect(0, sy + 3, size, 1.5);
        bctx.fillStyle = '#323232';
        bctx.fillRect(0, sy, size, 4);
      };
      const drawSeamV = (sx) => {
        ctx.fillStyle = 'rgba(26, 30, 36, 0.52)';
        ctx.fillRect(sx, 0, 3, size);
        ctx.fillStyle = 'rgba(215, 224, 235, 0.14)';
        ctx.fillRect(sx + 3, 0, 1.5, size);
        bctx.fillStyle = '#323232';
        bctx.fillRect(sx, 0, 4, size);
      };
      drawSeamH(0);
      drawSeamH(256);
      drawSeamV(0);
      drawSeamV(256);

      // Recessed Formwork Tie-Rod Holes & Mineral Water Run-off
      const holes = [
        [44, 44], [212, 44], [44, 212], [212, 212],
        [300, 44], [468, 44], [300, 212], [468, 212],
        [44, 300], [212, 300], [44, 468], [212, 468],
        [300, 300], [468, 300], [300, 468], [468, 468]
      ];
      holes.forEach(([hx, hy]) => {
        if (isW) {
          const drip = ctx.createLinearGradient(hx, hy, hx, hy + 52);
          drip.addColorStop(0, 'rgba(30, 34, 38, 0.34)');
          drip.addColorStop(1, 'rgba(30, 34, 38, 0)');
          ctx.fillStyle = drip;
          ctx.fillRect(hx - 4, hy + 4, 8, 52);
        }
        ctx.fillStyle = 'rgba(195, 205, 215, 0.18)';
        ctx.beginPath();
        ctx.arc(hx, hy + 1.5, 6.5, 0, twoPi);
        ctx.fill();

        ctx.fillStyle = '#2c3138';
        ctx.beginPath();
        ctx.arc(hx, hy, 5.5, 0, twoPi);
        ctx.fill();

        bctx.fillStyle = '#181818';
        bctx.beginPath();
        bctx.arc(hx, hy, 6.5, 0, twoPi);
        bctx.fill();
      });

      if (isW) {
        // Rainwater streaking from upper seams & damp base-of-wall grime
        for (let s = 0; s < 26; s++) {
          const sx = rand() * size;
          const sh = 65 + rand() * 140;
          const grad = ctx.createLinearGradient(sx, 0, sx, sh);
          grad.addColorStop(0, 'rgba(24, 28, 33, 0.36)');
          grad.addColorStop(1, 'rgba(24, 28, 33, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(sx, 0, 5 + rand() * 14, sh);
        }
        const baseGrime = ctx.createLinearGradient(0, size - 78, 0, size);
        baseGrime.addColorStop(0, 'rgba(24, 27, 30, 0)');
        baseGrime.addColorStop(1, 'rgba(24, 27, 30, 0.38)');
        ctx.fillStyle = baseGrime;
        ctx.fillRect(0, size - 78, size, 78);

        // Exposed aggregate spalling patches
        for (let p = 0; p < 7; p++) {
          const px = 30 + rand() * 440;
          const py = 30 + rand() * 440;
          const pr = 8 + rand() * 14;
          ctx.fillStyle = 'rgba(42, 46, 52, 0.42)';
          ctx.beginPath();
          ctx.arc(px, py, pr, 0, twoPi);
          ctx.fill();
          bctx.fillStyle = '#484848';
          bctx.beginPath();
          bctx.arc(px, py, pr, 0, twoPi);
          bctx.fill();
        }

        // Branching fine structural cracks
        for (let c = 0; c < 4; c++) {
          let cx = 40 + rand() * 430;
          let cy = 20 + rand() * 200;
          ctx.strokeStyle = 'rgba(22, 26, 30, 0.58)';
          ctx.lineWidth = 1.6;
          bctx.strokeStyle = '#262626';
          bctx.lineWidth = 2.2;
          ctx.beginPath();
          bctx.beginPath();
          ctx.moveTo(cx, cy);
          bctx.moveTo(cx, cy);
          for (let k = 0; k < 11; k++) {
            cx += (rand() - 0.48) * 26;
            cy += 18 + rand() * 14;
            ctx.lineTo(cx, cy);
            bctx.lineTo(cx, cy);
          }
          ctx.stroke();
          bctx.stroke();
        }
      }
    } else if (type === 'asphalt') {
      // Cold-patch asphalt repairs
      for (let p = 0; p < 3; p++) {
        const px = 40 + rand() * 320;
        const py = 40 + rand() * 320;
        const pw = 54 + rand() * 68;
        const ph = 42 + rand() * 58;
        ctx.fillStyle = 'rgba(34, 38, 44, 0.46)';
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeStyle = 'rgba(18, 20, 24, 0.55)';
        ctx.lineWidth = 2;
        ctx.strokeRect(px, py, pw, ph);
        bctx.fillStyle = '#747474';
        bctx.fillRect(px, py, pw, ph);
      }

      // Subtle dual-track tire marks
      ctx.strokeStyle = 'rgba(20, 22, 26, 0.24)';
      ctx.lineWidth = 11;
      [152, 206].forEach(tx => {
        ctx.beginPath();
        ctx.moveTo(tx, 0);
        ctx.bezierCurveTo(tx + 14, 170, tx - 12, 340, tx, size);
        ctx.stroke();
      });

      // Engine oil / grease stains
      for (let o = 0; o < 5; o++) {
        const ox = rand() * size;
        const oy = rand() * size;
        const rad = 16 + rand() * 24;
        const oGrad = ctx.createRadialGradient(ox, oy, 2, ox, oy, rad);
        oGrad.addColorStop(0, 'rgba(14, 16, 20, 0.46)');
        oGrad.addColorStop(0.65, 'rgba(20, 23, 28, 0.22)');
        oGrad.addColorStop(1, 'rgba(14, 16, 20, 0)');
        ctx.fillStyle = oGrad;
        ctx.beginPath();
        ctx.arc(ox, oy, rad, 0, twoPi);
        ctx.fill();
      }

      // Tar-sealed thermal cracks
      for (let c = 0; c < 4; c++) {
        let cx = rand() * size;
        let cy = rand() * (size * 0.4);
        ctx.strokeStyle = 'rgba(15, 17, 21, 0.72)';
        ctx.lineWidth = 2.4;
        bctx.strokeStyle = '#969696';
        bctx.lineWidth = 2.6;
        ctx.beginPath();
        bctx.beginPath();
        ctx.moveTo(cx, cy);
        bctx.moveTo(cx, cy);
        for (let k = 0; k < 10; k++) {
          cx += (rand() - 0.5) * 38;
          cy += 24 + rand() * 18;
          ctx.lineTo(cx, cy);
          bctx.lineTo(cx, cy);
        }
        ctx.stroke();
        bctx.stroke();
      }
    } else if (type === 'steel') {
      // 2x2 Structural Steel Panel Seams & Bevels
      [0, 256].forEach(pos => {
        ctx.fillStyle = 'rgba(18, 22, 28, 0.62)';
        ctx.fillRect(0, pos, size, 3);
        ctx.fillRect(pos, 0, 3, size);
        ctx.fillStyle = 'rgba(190, 204, 220, 0.22)';
        ctx.fillRect(0, pos + 3, size, 1.5);
        ctx.fillRect(pos + 3, 0, 1.5, size);

        bctx.fillStyle = '#363636';
        bctx.fillRect(0, pos, size, 3);
        bctx.fillRect(pos, 0, 3, size);
      });

      // Shaded Rivet Rows & Subtle Rust Weep
      for (let r = 24; r < size; r += 48) {
        [16, 240, 272, 496].forEach(ry => {
          if (rand() > 0.72) {
            const rGrad = ctx.createLinearGradient(r, ry, r, ry + 26);
            rGrad.addColorStop(0, 'rgba(110, 52, 24, 0.32)');
            rGrad.addColorStop(1, 'rgba(110, 52, 24, 0)');
            ctx.fillStyle = rGrad;
            ctx.fillRect(r - 3, ry + 2, 6, 26);
          }
          ctx.fillStyle = 'rgba(20, 24, 30, 0.65)';
          ctx.beginPath();
          ctx.arc(r, ry + 1.2, 4.2, 0, twoPi);
          ctx.fill();

          ctx.fillStyle = '#8b96a5';
          ctx.beginPath();
          ctx.arc(r, ry, 3.6, 0, twoPi);
          ctx.fill();

          bctx.fillStyle = '#efefef';
          bctx.beginPath();
          bctx.arc(r, ry, 4.0, 0, twoPi);
          bctx.fill();
        });
      }
    } else if (type.startsWith('container_')) {
      const isRustType = type === 'container_rust';
      // Top & Bottom Container Structural Frame Rails
      ctx.fillStyle = 'rgba(20, 24, 29, 0.36)';
      ctx.fillRect(0, 0, size, 20);
      ctx.fillRect(0, size - 20, size, 20);
      bctx.fillStyle = '#c8c8c8';
      bctx.fillRect(0, 0, size, 20);
      bctx.fillRect(0, size - 20, size, 20);

      // Paint Chipping & Iron-Oxide Rust along Corrugation Crests
      const rustCount = isRustType ? 48 : 26;
      for (let r = 0; r < rustCount; r++) {
        const crestX = (Math.floor(rand() * 16) * 32) + rand() * 8;
        const ry = rand() * size;
        const rw = 5 + rand() * 14;
        const rh = 12 + rand() * 34;

        // Exposed grey primer halo
        ctx.fillStyle = 'rgba(108, 116, 126, 0.34)';
        ctx.fillRect(crestX - 1.5, ry - 2, rw + 3, rh + 4);

        // Oxidized rust core
        ctx.fillStyle = isRustType ? 'rgba(98, 44, 18, 0.48)' : 'rgba(84, 38, 16, 0.36)';
        ctx.fillRect(crestX, ry, rw, rh);

        bctx.fillStyle = '#5e5e5e';
        bctx.fillRect(crestX, ry, rw, rh);
      }

      // Horizontal forklift scuff scrapes
      for (let sc = 0; sc < 6; sc++) {
        const sy = 60 + rand() * 390;
        const sx = rand() * 260;
        const sw = 80 + rand() * 180;
        ctx.fillStyle = 'rgba(210, 216, 224, 0.16)';
        ctx.fillRect(sx, sy, sw, 2.5);
      }

      // Crisp Weathered Military Stencils
      ctx.fillStyle = 'rgba(238, 242, 246, 0.68)';
      ctx.font = 'bold 24px monospace';
      ctx.fillText('MIL-LOG // 40HC', 36, 72);
      ctx.font = 'bold 15px monospace';
      ctx.fillText('MAX GROSS 30,480 KG', 36, 98);
      ctx.fillText(type === 'container_blue' ? 'SEC-A // ASKER' : type === 'container_red' ? 'SEC-B // MİLİS' : 'ORD-DEPOT // 07', 36, 122);
    } else if (type === 'wood') {
      // 6 Plank Horizontal Seams & Staggered Vertical Joints
      for (let p = 0; p < 6; p++) {
        const py = Math.round(p * 85.34);
        ctx.fillStyle = 'rgba(34, 20, 8, 0.68)';
        ctx.fillRect(0, py, size, 3);
        ctx.fillStyle = 'rgba(225, 185, 140, 0.16)';
        ctx.fillRect(0, py + 3, size, 1.5);
        bctx.fillStyle = '#242424';
        bctx.fillRect(0, py, size, 3.5);

        const jointX = ((p * 173 + 96) % 420) + 46;
        ctx.fillStyle = 'rgba(34, 20, 8, 0.58)';
        ctx.fillRect(jointX, py, 2.5, 85);
        bctx.fillStyle = '#2a2a2a';
        bctx.fillRect(jointX, py, 3, 85);

        // Natural Wood Knot
        if (p % 2 === 1) {
          const kx = ((p * 131 + 140) % 380) + 60;
          const ky = py + 42;
          ctx.fillStyle = 'rgba(54, 32, 14, 0.45)';
          ctx.beginPath();
          ctx.ellipse(kx, ky, 14, 7, 0.12, 0, twoPi);
          ctx.fill();
          bctx.fillStyle = '#525252';
          bctx.beginPath();
          bctx.ellipse(kx, ky, 14, 7, 0.12, 0, twoPi);
          bctx.fill();
        }
      }

      // Crate Edge Reinforcement Battens & Nail Heads
      [18, size - 18].forEach(nx => {
        for (let ny = 42; ny < size; ny += 85) {
          ctx.fillStyle = '#2b2623';
          ctx.beginPath();
          ctx.arc(nx, ny, 3.2, 0, twoPi);
          ctx.fill();
          bctx.fillStyle = '#404040';
          bctx.beginPath();
          bctx.arc(nx, ny, 3.5, 0, twoPi);
          bctx.fill();
        }
      });
    } else if (type === 'sandbag') {
      // Stitched Bag Ends & Crevice Seam Lines
      for (let c = 0; c < 4; c++) {
        const yTop = c * 128;
        const offsetX = (c & 1) ? 128 : 0;

        ctx.strokeStyle = 'rgba(42, 34, 22, 0.58)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, yTop);
        ctx.lineTo(size, yTop);
        ctx.stroke();

        for (let b = -1; b < 3; b++) {
          const bx = b * 256 + offsetX;
          // Vertical bag-to-bag seam
          ctx.strokeStyle = 'rgba(38, 30, 20, 0.62)';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(bx, yTop + 4);
          ctx.lineTo(bx, yTop + 124);
          ctx.stroke();

          // Stitched burlap end-hem dashes
          ctx.strokeStyle = 'rgba(65, 54, 38, 0.55)';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(bx + 14, yTop + 12);
          ctx.lineTo(bx + 14, yTop + 116);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
    } else if (type === 'hazard') {
      // Top & Bottom Metallic Trim Borders & Restrained Scuffs
      ctx.fillStyle = 'rgba(18, 22, 27, 0.72)';
      ctx.fillRect(0, 0, size, 12);
      ctx.fillRect(0, size - 12, size, 12);
      bctx.fillStyle = '#5a5a5a';
      bctx.fillRect(0, 0, size, 12);
      bctx.fillRect(0, size - 12, size, 12);

      for (let s = 0; s < 14; s++) {
        const sx = rand() * size;
        const sy = 16 + rand() * (size - 32);
        ctx.fillStyle = 'rgba(55, 62, 70, 0.32)';
        ctx.fillRect(sx, sy, 8 + rand() * 18, 2 + rand() * 4);
      }
    }

      }

export { paintSurfaceDetails };
