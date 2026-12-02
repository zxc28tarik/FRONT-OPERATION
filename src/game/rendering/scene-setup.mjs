      function configureRenderer(renderer,THREE,window){
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        // V26F: restrained exposure to preserve bright concrete and metal details.
        renderer.toneMappingExposure = 1.04;

      }

      function createSceneGraph(THREE,window){
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x78838c);
        // V26F: slightly cleaner long-range silhouettes, no changes to geometry or view distance.
        scene.fog = new THREE.FogExp2(0x78838c, 0.0077);

        const camera = new THREE.PerspectiveCamera(74, window.innerWidth / window.innerHeight, 0.03, 280);
        camera.rotation.order = 'YXZ';
        scene.add(camera);

        // Viewmodel Group attached to camera
        const viewmodelGroup = new THREE.Group();
        camera.add(viewmodelGroup);

        // Muzzle Flash Point Light (brief illumination on shot)
        const muzzleLight = new THREE.PointLight(0xffb74d, 0, 8.5, 2);
        viewmodelGroup.add(muzzleLight);

        // Overcast War Rock Industrial Lighting
        const hemiLight = new THREE.HemisphereLight(0xcdd8e1, 0x454348, 1.00);
        hemiLight.position.set(0, 50, 0);
        scene.add(hemiLight);

        const dirLight = new THREE.DirectionalLight(0xffefdc, 1.12);
        dirLight.position.set(42, 68, 34);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        dirLight.shadow.camera.near = 10;
        dirLight.shadow.camera.far = 180;
        const d = 66;
        dirLight.shadow.camera.left = -d;
        dirLight.shadow.camera.right = d;
        dirLight.shadow.camera.top = d;
        dirLight.shadow.camera.bottom = -d;
        dirLight.shadow.bias = -0.0005;
        scene.add(dirLight);

        // Warehouse interior warm industrial lights
        const warehouseLight1 = new THREE.PointLight(0xffc28b, 1.18, 31, 1.7);
        warehouseLight1.position.set(-28, 7.6, -18);
        scene.add(warehouseLight1);

        const warehouseLight2 = new THREE.PointLight(0xffc28b, 1.18, 31, 1.7);
        warehouseLight2.position.set(-28, 7.6, 18);
        scene.add(warehouseLight2);

        return { scene, camera, viewmodelGroup, muzzleLight, hemiLight, dirLight, d, warehouseLight1, warehouseLight2 };
      }

      function getRendererAnisotropy(renderer){
        const maxAniso = renderer.capabilities && renderer.capabilities.getMaxAnisotropy
          ? Math.min(8, renderer.capabilities.getMaxAnisotropy())
          : 4;

        return maxAniso;
      }

export { configureRenderer, createSceneGraph, getRendererAnisotropy };
