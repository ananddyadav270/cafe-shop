import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer';
import './ThreeScene.css';

const ThreeScene = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cssRendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#faf7f0');
    scene.fog = new THREE.FogExp2('#faf7f0', 0.012);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(8, 5, 14);
    camera.lookAt(0, 1, 0);
    cameraRef.current = camera;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // CSS2 Renderer for labels
    const cssRenderer = new CSS2DRenderer();
    cssRenderer.setSize(window.innerWidth, window.innerHeight);
    cssRenderer.domElement.style.position = 'absolute';
    cssRenderer.domElement.style.top = '0';
    cssRenderer.domElement.style.left = '0';
    cssRenderer.domElement.style.pointerEvents = 'none';
    containerRef.current.appendChild(cssRenderer.domElement);
    cssRendererRef.current = cssRenderer;

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controls.enableZoom = true;
    controls.enablePan = false;
    controls.maxPolarAngle = Math.PI / 2.3;
    controls.minDistance = 6;
    controls.maxDistance = 22;
    controls.target.set(0, 2, 0);
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404c38, 0.45);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xfff5e6, 1.1);
    mainLight.position.set(5, 12, 5);
    mainLight.castShadow = true;
    mainLight.receiveShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    const d = 12;
    mainLight.shadow.camera.left = -d;
    mainLight.shadow.camera.right = d;
    mainLight.shadow.camera.top = d;
    mainLight.shadow.camera.bottom = -d;
    mainLight.shadow.camera.near = 1;
    mainLight.shadow.camera.far = 30;
    mainLight.shadow.bias = -0.0005;
    scene.add(mainLight);

    const fillLight1 = new THREE.PointLight(0xe0c8a8, 0.9);
    fillLight1.position.set(-3, 5, 6);
    scene.add(fillLight1);

    const fillLight2 = new THREE.PointLight(0xc7d4c0, 0.6);
    fillLight2.position.set(6, 3, -4);
    scene.add(fillLight2);

    const backLight = new THREE.PointLight(0xb3a68d, 0.5);
    backLight.position.set(-2, 4, -10);
    scene.add(backLight);

    // Ground
    const groundGeometry = new THREE.CircleGeometry(18, 32);
    const groundMaterial = new THREE.MeshStandardMaterial({ color: 0xdfd9cc, roughness: 0.7 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.01;
    ground.receiveShadow = true;
    scene.add(ground);

    const gridHelper = new THREE.GridHelper(35, 20, 0x7f8c7a, 0xb1aa9a);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);

    // Central table
    const tableBase = new THREE.CylinderGeometry(1.8, 2.0, 0.4, 8);
    const tableMat = new THREE.MeshStandardMaterial({ color: 0xb08968, roughness: 0.65 });
    const table = new THREE.Mesh(tableBase, tableMat);
    table.position.set(0, 0.2, 0);
    table.receiveShadow = true;
    table.castShadow = true;
    scene.add(table);

    const tableTop = new THREE.CylinderGeometry(1.9, 1.9, 0.08, 8);
    const topMat = new THREE.MeshStandardMaterial({ color: 0xd6c4b2, roughness: 0.5 });
    const top = new THREE.Mesh(tableTop, topMat);
    top.position.set(0, 0.45, 0);
    top.receiveShadow = true;
    top.castShadow = true;
    scene.add(top);

    // Teapot
    const teapotGroup = new THREE.Group();
    const body = new THREE.SphereGeometry(0.45, 32, 16);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xc27e5e, roughness: 0.3 });
    const main = new THREE.Mesh(body, bodyMat);
    main.position.y = 0.3;
    main.castShadow = true;
    main.receiveShadow = true;
    teapotGroup.add(main);

    const lid = new THREE.CylinderGeometry(0.25, 0.3, 0.1, 8);
    const lidMat = new THREE.MeshStandardMaterial({ color: 0xbc8f6b });
    const lidMesh = new THREE.Mesh(lid, lidMat);
    lidMesh.position.y = 0.65;
    lidMesh.castShadow = true;
    teapotGroup.add(lidMesh);

    const knob = new THREE.SphereGeometry(0.06);
    const knobMat = new THREE.MeshStandardMaterial({ color: 0xae7e5b });
    const knobMesh = new THREE.Mesh(knob, knobMat);
    knobMesh.position.y = 0.74;
    knobMesh.castShadow = true;
    teapotGroup.add(knobMesh);

    teapotGroup.position.set(0.2, 0.55, 0.4);
    teapotGroup.scale.set(0.9, 0.9, 0.9);
    scene.add(teapotGroup);

    // Cups
    const addCup = (x, z, color) => {
      const cupGroup = new THREE.Group();
      const cupMat = new THREE.MeshStandardMaterial({ color, roughness: 0.25 });
      const cyl = new THREE.CylinderGeometry(0.22, 0.18, 0.2, 12);
      const cup = new THREE.Mesh(cyl, cupMat);
      cup.position.y = 0.1;
      cup.castShadow = true;
      cup.receiveShadow = true;
      cupGroup.add(cup);
      cupGroup.position.set(x, 0.52, z);
      return cupGroup;
    };

    scene.add(addCup(-0.5, 0.8, 0xdad3c9));
    scene.add(addCup(0.8, -0.3, 0xb7a089));

    // Floating particles
    const particlesGeo = new THREE.BufferGeometry();
    const count = 400;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const r = 5 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI - Math.PI / 2;
      positions[i] = Math.cos(theta) * r * Math.cos(phi);
      positions[i + 1] = 2 + Math.sin(phi) * r * 0.6 + 2;
      positions[i + 2] = Math.sin(theta) * r * Math.cos(phi);
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({ 
      color: 0x9db28b, 
      size: 0.08, 
      transparent: true, 
      opacity: 0.5 
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // CSS Labels
    const createLabel = (text, pos, fontSize = '18px', color = '#2d4a33') => {
      const div = document.createElement('div');
      div.textContent = text;
      div.style.color = color;
      div.style.fontFamily = '"Inter", sans-serif';
      div.style.fontSize = fontSize;
      div.style.fontWeight = '500';
      div.style.background = 'rgba(255,255,245,0.7)';
      div.style.padding = '6px 18px';
      div.style.borderRadius = '40px';
      div.style.backdropFilter = 'blur(8px)';
      div.style.border = '1px solid rgba(180,150,120,0.3)';
      div.style.pointerEvents = 'none';
      div.style.boxShadow = '0 6px 14px rgba(0,0,0,0.03)';
      
      const label = new CSS2DObject(div);
      label.position.copy(pos);
      return label;
    };

scene.add(createLabel('🍵 Premium Tea · ₹375+', new THREE.Vector3(-1.8, 2.6, 1.2), '17px'));
scene.add(createLabel('☕ Espresso · ₹325', new THREE.Vector3(2.2, 2.4, -0.5), '17px', '#6b4a2c'));
    scene.add(createLabel('✨ House Specials', new THREE.Vector3(0.5, 3.5, -1.8), '16px', '#3f6040'));

    // Trees
    const createTree = (x, z, scale = 1) => {
      const group = new THREE.Group();
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c6a56 });
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x69855c });
      
      const trunk = new THREE.CylinderGeometry(0.25, 0.35, 1.8);
      const trunkMesh = new THREE.Mesh(trunk, trunkMat);
      trunkMesh.position.y = 0.9;
      trunkMesh.castShadow = true;
      trunkMesh.receiveShadow = true;
      group.add(trunkMesh);
      
      const foliage1 = new THREE.ConeGeometry(1.0, 1.4, 8);
      const fol1 = new THREE.Mesh(foliage1, leafMat);
      fol1.position.y = 1.9;
      fol1.castShadow = true;
      fol1.receiveShadow = true;
      group.add(fol1);
      
      const foliage2 = new THREE.ConeGeometry(0.8, 1.2, 8);
      const fol2 = new THREE.Mesh(foliage2, leafMat);
      fol2.position.y = 2.6;
      fol2.castShadow = true;
      fol2.receiveShadow = true;
      group.add(fol2);
      
      group.position.set(x, 0, z);
      group.scale.set(scale, scale, scale);
      return group;
    };

    scene.add(createTree(-3.5, 2.8, 1.0));
    scene.add(createTree(4.2, -3.0, 1.1));
    scene.add(createTree(-2.0, -4.5, 0.9));
    scene.add(createTree(5.0, 1.5, 0.8));

    // Animation loop
    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);
      
      controls.update();
      particles.rotation.y += 0.001;
      
      renderer.render(scene, camera);
      cssRenderer.render(scene, camera);
    };
    
    animate();

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      cssRenderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
        containerRef.current?.removeChild(rendererRef.current.domElement);
      }
      if (cssRendererRef.current) {
        containerRef.current?.removeChild(cssRendererRef.current.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="three-scene-container" />;
};

export default ThreeScene;