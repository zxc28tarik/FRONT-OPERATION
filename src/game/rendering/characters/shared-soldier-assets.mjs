      function createSoldierAssetStore(THREE){
      let SOLDIER_SHARED = null;
      function getSoldierSharedAssets() {
        if (SOLDIER_SHARED) return SOLDIER_SHARED;

        // V26H: unify textile matte response and painted metal with Marien's overcast light.
        // Team identification materials remain unchanged for gameplay readability.
        const mats = {
          blueUniform: new THREE.MeshStandardMaterial({ color: 0x304153, roughness: 0.94, metalness: 0.01 }),
          bluePants: new THREE.MeshStandardMaterial({ color: 0x273649, roughness: 0.96, metalness: 0.01 }),
          blueIFF: new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x1d4ed8, emissiveIntensity: 0.25, roughness: 0.45 }),
          redUniform: new THREE.MeshStandardMaterial({ color: 0x563536, roughness: 0.94, metalness: 0.01 }),
          redPants: new THREE.MeshStandardMaterial({ color: 0x3e2c2e, roughness: 0.96, metalness: 0.01 }),
          redIFF: new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0xb91c1c, emissiveIntensity: 0.25, roughness: 0.45 }),
          vestRig: new THREE.MeshStandardMaterial({ color: 0x343c44, roughness: 0.84, metalness: 0.06 }),
          pouchCoyote: new THREE.MeshStandardMaterial({ color: 0x5a5346, roughness: 0.90, metalness: 0.02 }),
          helmetOlive: new THREE.MeshStandardMaterial({ color: 0x414a50, roughness: 0.70, metalness: 0.12 }),
          visorLens: new THREE.MeshStandardMaterial({ color: 0x182b38, roughness: 0.23, metalness: 0.55 }),
          bootLeather: new THREE.MeshStandardMaterial({ color: 0x22262a, roughness: 0.87, metalness: 0.03 }),
          gloveDark: new THREE.MeshStandardMaterial({ color: 0x262b30, roughness: 0.88, metalness: 0.03 }),
          skinTone: new THREE.MeshStandardMaterial({ color: 0xc89a78, roughness: 0.68, metalness: 0.02 }),
          gunMetal: new THREE.MeshStandardMaterial({ color: 0x252b32, roughness: 0.47, metalness: 0.73 }),
          gunSteel: new THREE.MeshStandardMaterial({ color: 0x697784, roughness: 0.40, metalness: 0.77 }),
          brassBelt: new THREE.MeshStandardMaterial({ color: 0xb7823e, roughness: 0.43, metalness: 0.70 }),
          medPack: new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.55, metalness: 0.10 }),
          medCross: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 }),
          engPack: new THREE.MeshStandardMaterial({ color: 0x7c5832, roughness: 0.75, metalness: 0.12 }),
          ghillieOlive: new THREE.MeshStandardMaterial({ color: 0x364432, roughness: 0.92, metalness: 0.02 })
        };

        const helmetPoints = [
          new THREE.Vector2(0.001, 0.125),
          new THREE.Vector2(0.068, 0.118),
          new THREE.Vector2(0.112, 0.082),
          new THREE.Vector2(0.126, 0.022),
          new THREE.Vector2(0.122, -0.028),
          new THREE.Vector2(0.106, -0.036)
        ];

        const geos = {
          hipJoint: new THREE.SphereGeometry(0.072, 10, 8),
          thigh: new THREE.CylinderGeometry(0.076, 0.062, 0.36, 10),
          kneeJoint: new THREE.SphereGeometry(0.062, 10, 8),
          kneePad: new THREE.BoxGeometry(0.088, 0.095, 0.055),
          shin: new THREE.CylinderGeometry(0.060, 0.052, 0.35, 10),
          bootAnkle: new THREE.BoxGeometry(0.104, 0.095, 0.145),
          bootSole: new THREE.BoxGeometry(0.114, 0.045, 0.235),
          bootToe: new THREE.SphereGeometry(0.055, 8, 6),
          holster: new THREE.BoxGeometry(0.045, 0.15, 0.095),
          pelvis: new THREE.BoxGeometry(0.32, 0.14, 0.21),
          belt: new THREE.BoxGeometry(0.34, 0.055, 0.23),
          beltBuckle: new THREE.BoxGeometry(0.065, 0.062, 0.025),
          abdomen: new THREE.CylinderGeometry(0.145, 0.155, 0.18, 12),
          chest: new THREE.BoxGeometry(0.37, 0.36, 0.22),
          vestFront: new THREE.BoxGeometry(0.32, 0.34, 0.065),
          vestBack: new THREE.BoxGeometry(0.31, 0.35, 0.065),
          magPouch: new THREE.BoxGeometry(0.068, 0.125, 0.045),
          adminPouch: new THREE.BoxGeometry(0.15, 0.075, 0.04),
          iffChest: new THREE.BoxGeometry(0.11, 0.042, 0.015),
          iffBack: new THREE.BoxGeometry(0.16, 0.055, 0.015),
          radioBody: new THREE.BoxGeometry(0.058, 0.135, 0.042),
          radioAnt: new THREE.CylinderGeometry(0.005, 0.007, 0.22, 6),
          shoulderJoint: new THREE.SphereGeometry(0.068, 10, 8),
          upperArm: new THREE.CylinderGeometry(0.062, 0.054, 0.24, 10),
          armBand: new THREE.CylinderGeometry(0.064, 0.064, 0.065, 10),
          elbowJoint: new THREE.SphereGeometry(0.054, 8, 8),
          forearm: new THREE.CylinderGeometry(0.052, 0.044, 0.23, 10),
          handGlove: new THREE.BoxGeometry(0.065, 0.058, 0.078),
          neck: new THREE.CylinderGeometry(0.056, 0.066, 0.10, 10),
          headSkull: new THREE.SphereGeometry(0.106, 14, 12),
          jaw: new THREE.BoxGeometry(0.125, 0.085, 0.135),
          helmetShell: new THREE.LatheGeometry(helmetPoints.slice().reverse(), 16),
          helmetBand: new THREE.CylinderGeometry(0.126, 0.128, 0.022, 16),
          nvgMount: new THREE.BoxGeometry(0.042, 0.046, 0.024),
          goggles: new THREE.BoxGeometry(0.185, 0.052, 0.045),
          earCup: new THREE.CylinderGeometry(0.036, 0.036, 0.032, 10),
          heavyShoulder: new THREE.BoxGeometry(0.145, 0.15, 0.19),
          heavyCollar: new THREE.BoxGeometry(0.39, 0.075, 0.27),
          medBag: new THREE.BoxGeometry(0.26, 0.32, 0.13),
          medCrossH: new THREE.BoxGeometry(0.12, 0.032, 0.015),
          medCrossV: new THREE.BoxGeometry(0.032, 0.12, 0.015),
          engPack: new THREE.BoxGeometry(0.26, 0.30, 0.13),
          engTube: new THREE.CylinderGeometry(0.032, 0.032, 0.26, 8),
          claymoreBack: new THREE.BoxGeometry(0.16, 0.10, 0.035),
          sniperCape: new THREE.CylinderGeometry(0.16, 0.24, 0.24, 12, 1, false, Math.PI * 0.15, Math.PI * 0.7),
          sniperHood: new THREE.SphereGeometry(0.132, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
          heavyPack: new THREE.BoxGeometry(0.30, 0.35, 0.16),
          ammoFeed: new THREE.BoxGeometry(0.045, 0.16, 0.09)
        };

        SOLDIER_SHARED = { mats, geos };
        return SOLDIER_SHARED;
      }

      return getSoldierSharedAssets;
      }

export { createSoldierAssetStore };
