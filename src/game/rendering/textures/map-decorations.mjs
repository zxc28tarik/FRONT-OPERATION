      function createMapDecorations({document,THREE,scene}){
      function createCorridorSign(text, bgColor, borderColor, x, y, z, rotY = 0) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 64;
        const ctx = c.getContext('2d');
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 256, 64);
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, 250, 58);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 21px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 128, 33);

        const tex = new THREE.CanvasTexture(c);
        const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.25 });
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.8), mat);
        mesh.position.set(x, y, z);
        mesh.rotation.y = rotY;
        scene.add(mesh);
      }

      // Preserve V5 approved original chain-link fence texture.
      function makeFenceAlphaTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 128, 128);
    g.strokeStyle = '#9ca3af';
    g.lineWidth = 3;
    for (let i = -128; i < 256; i += 16) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke();
      g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 2);
    return tex;
  }

      return { createCorridorSign, makeFenceAlphaTexture };
      }

export { createMapDecorations };
