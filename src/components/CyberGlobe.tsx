"use client";

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Sample simulated IP nodes for attacks representing global connections
const NETWORK_NODES = [
  { name: "Nashik, India", lat: 19.9975, lng: 73.7898 },
  { name: "New York, USA", lat: 40.7128, lng: -74.0060 },
  { name: "London, UK", lat: 51.5074, lng: -0.1278 },
  { name: "Tokyo, Japan", lat: 35.6762, lng: 139.6503 },
  { name: "Sydney, Australia", lat: -33.8688, lng: 151.2093 },
  { name: "São Paulo, Brazil", lat: -23.5505, lng: -46.6333 },
  { name: "Frankfurt, Germany", lat: 50.1109, lng: 8.6821 },
  { name: "Singapore", lat: 1.3521, lng: 103.8198 },
  { name: "Cape Town, South Africa", lat: -33.9249, lng: 18.4241 },
];

export default function CyberGlobe() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeLog, setActiveLog] = useState<string[]>([]);

  // Push some random fake scan activity logs
  useEffect(() => {
    const logs = [
      "SYSTEM INITIATED: Port scans matching VishwaCTF signature",
      "INTEGRITY CHECK: Verified certificates for AWS Academy Foundation",
      "DIAGNOSTIC: Port Scanner Tool socket established successfully",
      "HANDSHAKE: Vishing mitigation vectors computed for CallShield AI",
      "AUDIT: Keyboard Activity Monitor debugged in sandboxed VM",
      "TRAFFIC: Normal latency on route to Nashik K.K.W.I.E.E.R",
      "TELEMETRY: Connection secured via CCNA security policy protocol",
      "ATTACK REPELLED: Brute-force simulation halted on SSH port 22",
    ];

    setActiveLog([logs[0], logs[1], logs[2]]);

    const interval = setInterval(() => {
      const randomLog = logs[Math.floor(Math.random() * logs.length)];
      const timestamp = new Date().toLocaleTimeString();
      setActiveLog(prev => [`[${timestamp}] ${randomLog}`, ...prev.slice(0, 5)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Dimensions
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.005);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 210;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Create Holographic Dotted Earth
    const radius = 60;
    const dotCount = 3500;
    const positions = new Float32Array(dotCount * 3);
    const colors = new Float32Array(dotCount * 3);

    for (let i = 0; i < dotCount; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / dotCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color node mapping: Gradient of Cyan and Purple
      const isEquator = Math.abs(y) < 10;
      const r = isEquator ? 0.0 : 0.65;
      const g = isEquator ? 0.95 : 0.3;
      const b = isEquator ? 1.0 : 0.95;

      colors[i * 3] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom glow shader-like material with soft circular points
    const loader = new THREE.TextureLoader();
    // Create a circular dot programmatically to avoid external dependency issues
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 16);
    const dotTexture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      map: dotTexture,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const globePoints = new THREE.Points(geometry, material);
    globeGroup.add(globePoints);

    // Add Wireframe Ring/Grid around the globe
    const ringGeo = new THREE.RingGeometry(63, 63.5, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00f2ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    globeGroup.add(ring);

    // Helpers to convert Lat/Lng to Vector3
    const latLngToVector3 = (lat: number, lng: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);

      const x = -(r * Math.sin(phi) * Math.sin(theta));
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.cos(theta);

      return new THREE.Vector3(x, y, z);
    };

    // Plot connection arcs
    const arcGroup = new THREE.Group();
    globeGroup.add(arcGroup);

    const connections: { curve: THREE.CatmullRomCurve3; progress: number; line: THREE.Line; pulse: THREE.Mesh }[] = [];

    // Create paths connecting India (home node) to other global locations
    const homeNode = NETWORK_NODES[0];
    const homeVec = latLngToVector3(homeNode.lat, homeNode.lng, radius);

    // Add static glow mesh for India
    const pointGeo = new THREE.SphereGeometry(1.2, 8, 8);
    const homePointMat = new THREE.MeshBasicMaterial({ color: 0x00f2ff });
    const homePointMesh = new THREE.Mesh(pointGeo, homePointMat);
    homePointMesh.position.copy(homeVec);
    globeGroup.add(homePointMesh);

    NETWORK_NODES.slice(1).forEach((dest) => {
      const destVec = latLngToVector3(dest.lat, dest.lng, radius);

      // Create static destination nodes
      const destPointMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
      const destPointMesh = new THREE.Mesh(pointGeo, destPointMat);
      destPointMesh.position.copy(destVec);
      globeGroup.add(destPointMesh);

      // Calculate midpoint extruded out for curved arc
      const midPoint = new THREE.Vector3().addVectors(homeVec, destVec).multiplyScalar(0.5);
      const dist = homeVec.distanceTo(destVec);
      midPoint.normalize().multiplyScalar(radius + dist * 0.25); // extrude outward relative to distance

      // Create spline curve
      const curve = new THREE.CatmullRomCurve3([homeVec, midPoint, destVec]);
      const points = curve.getPoints(50);
      const arcGeometry = new THREE.BufferGeometry().setFromPoints(points);

      const arcMaterial = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending
      });
      const arcLine = new THREE.Line(arcGeometry, arcMaterial);
      arcGroup.add(arcLine);

      // Add a moving pulse sphere on the arc
      const pulseGeo = new THREE.SphereGeometry(0.6, 8, 8);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0x00f2ff,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending
      });
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      arcGroup.add(pulseMesh);

      connections.push({
        curve,
        progress: Math.random(), // randomize starting position
        line: arcLine,
        pulse: pulseMesh
      });
    });

    // Lights
    const ambientLight = new THREE.AmbientLight(0x0a0f28, 1);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x00f2ff, 1.5);
    dirLight1.position.set(100, 100, 100);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xa855f7, 1);
    dirLight2.position.set(-100, -100, -100);
    scene.add(dirLight2);

    // Animation Loop
    let animationFrameId: number;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = currentMount.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      targetX = x * 0.0005;
      targetY = y * 0.0005;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate Globe smoothly
      globeGroup.rotation.y += 0.002;
      globeGroup.rotation.x += 0.0005;

      // Mouse drag inertia parallax
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;
      globeGroup.rotation.y += mouseX;
      globeGroup.rotation.x += mouseY;

      // Animate pulses on curves
      connections.forEach((conn) => {
        conn.progress += 0.006;
        if (conn.progress > 1) {
          conn.progress = 0;
        }
        const point = conn.curve.getPointAt(conn.progress);
        conn.pulse.position.copy(point);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      currentMount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[350px] lg:h-[500px] flex items-center justify-center">
      {/* 3D Canvas Mount Point */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Cyber logs overlays - holographic terminal sidebar */}
      <div className="absolute left-4 bottom-4 glass-panel p-3 border border-primary-cyan/20 rounded-md w-72 pointer-events-none hidden md:block select-none text-left">
        <div className="flex items-center space-x-2 border-b border-primary-cyan/20 pb-1 mb-2">
          <span className="w-2 h-2 rounded-full bg-primary-cyan animate-pulse"></span>
          <span className="font-mono text-xs text-primary-cyan font-semibold tracking-widest uppercase">Live Scans / Telemetry</span>
        </div>
        <div className="space-y-1.5 h-20 overflow-hidden font-mono text-[9px] text-primary-cyan/70">
          {activeLog.map((log, index) => (
            <p key={index} className="truncate">{log}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
