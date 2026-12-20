import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MOLECULES_3D } from '../data/biochemistryData';
import { Molecule3DData } from '../types';
import { RotateCw, ZoomIn, ZoomOut, Sparkles, Layers, Info } from 'lucide-react';

const ELEMENT_COLORS: Record<string, { color: number; name: string; hex: string }> = {
  C: { color: 0x334155, name: 'Karbon (C)', hex: '#334155' },
  H: { color: 0xf1f5f9, name: 'Hidrojen (H)', hex: '#e2e8f0' },
  O: { color: 0xef4444, name: 'Oksijen (O)', hex: '#ef4444' },
  N: { color: 0x2563eb, name: 'Azot (N)', hex: '#2563eb' },
  P: { color: 0xf59e0b, name: 'Fosfor (P)', hex: '#f59e0b' },
  Fe: { color: 0xd97706, name: 'Demir (Fe²⁺)', hex: '#d97706' },
  S: { color: 0x10b981, name: 'Kükürt (S)', hex: '#10b981' },
};

const ELEMENT_RADII: Record<string, number> = {
  C: 0.38,
  H: 0.22,
  O: 0.35,
  N: 0.36,
  P: 0.44,
  Fe: 0.52,
  S: 0.42,
};

export const MolecularViewer3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedMoleculeId, setSelectedMoleculeId] = useState<string>('glucose');
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [displayMode, setDisplayMode] = useState<'ball' | 'spacefill'>('ball');
  
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const moleculeGroupRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePosition = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animationFrameId = useRef<number | null>(null);

  const selectedMolecule: Molecule3DData =
    MOLECULES_3D.find((m) => m.id === selectedMoleculeId) || MOLECULES_3D[0];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9);
    cameraRef.current = camera;

    const isLowPower =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);

    // Renderer (disable expensive antialias/shadows on mobile/weak devices)
    const renderer = new THREE.WebGLRenderer({ antialias: !isLowPower, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 1.5));
    renderer.shadowMap.enabled = false;
    rendererRef.current = renderer;

    container.replaceChildren(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight1.position.set(6, 8, 8);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x0ea5e9, 0.6);
    dirLight2.position.set(-6, -6, -4);
    scene.add(dirLight2);

    // Group for molecule
    const moleculeGroup = new THREE.Group();
    scene.add(moleculeGroup);
    moleculeGroupRef.current = moleculeGroup;

    // Mouse Controls
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current || !moleculeGroupRef.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;

      moleculeGroupRef.current.rotation.y += deltaX * 0.008;
      moleculeGroupRef.current.rotation.x += deltaY * 0.008;

      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!cameraRef.current) return;
      const zoomSpeed = 0.005;
      cameraRef.current.position.z = Math.min(
        Math.max(cameraRef.current.position.z + e.deltaY * zoomSpeed, 4),
        15
      );
    };

    // Touch Controls
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMousePosition.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current || !moleculeGroupRef.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.current.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.current.y;

      moleculeGroupRef.current.rotation.y += deltaX * 0.01;
      moleculeGroupRef.current.rotation.x += deltaY * 0.01;

      previousMousePosition.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    dom.addEventListener('wheel', handleWheel, { passive: false });
    dom.addEventListener('touchstart', handleTouchStart);
    dom.addEventListener('touchmove', handleTouchMove);
    dom.addEventListener('touchend', handleTouchEnd);

    // Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      cameraRef.current.aspect = width / height;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(width, height);
    });
    resizeObserver.observe(container);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let isVisible = !document.hidden;
    let isIntersecting = true;
    let lastFrameTime = 0;
    const FRAME_INTERVAL_MS = 33; // ~30 FPS cap

    const scheduleFrame = () => {
      if (isVisible && isIntersecting && animationFrameId.current === null) {
        animationFrameId.current = requestAnimationFrame(animate);
      }
    };

    const animate = (now: number) => {
      animationFrameId.current = null;
      if (!isVisible || !isIntersecting) return;

      if (now - lastFrameTime >= FRAME_INTERVAL_MS) {
        lastFrameTime = now;
        if (
          moleculeGroupRef.current &&
          isAutoRotating &&
          !isDraggingRef.current &&
          !prefersReducedMotion
        ) {
          moleculeGroupRef.current.rotation.y += 0.008;
          moleculeGroupRef.current.rotation.x += 0.003;
        }
        if (rendererRef.current && sceneRef.current && cameraRef.current) {
          rendererRef.current.render(sceneRef.current, cameraRef.current);
        }
      }
      scheduleFrame();
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (!isVisible && animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      } else if (isVisible) {
        scheduleFrame();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isIntersecting = entries[0]?.isIntersecting ?? true;
          if (!isIntersecting && animationFrameId.current !== null) {
            cancelAnimationFrame(animationFrameId.current);
            animationFrameId.current = null;
          } else if (isIntersecting) {
            scheduleFrame();
          }
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(container);
    }

    scheduleFrame();

    const disposeGroupObjects = (grp: THREE.Group | null) => {
      if (!grp) return;
      while (grp.children.length > 0) {
        const obj = grp.children[0] as THREE.Mesh;
        grp.remove(obj);
        if (obj.geometry) obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else if (obj.material) {
          obj.material.dispose();
        }
      }
    };

    return () => {
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
      dom.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      dom.removeEventListener('wheel', handleWheel);
      dom.removeEventListener('touchstart', handleTouchStart);
      dom.removeEventListener('touchmove', handleTouchMove);
      dom.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (intersectionObserver) intersectionObserver.disconnect();
      resizeObserver.disconnect();
      disposeGroupObjects(moleculeGroupRef.current);
      renderer.dispose();
    };
  }, [isAutoRotating]);

  // Build 3D Molecule Mesh when selectedMolecule or displayMode changes
  useEffect(() => {
    const group = moleculeGroupRef.current;
    if (!group) return;

    const isLowPower =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);
    const segments = isLowPower ? 18 : 24;

    // Clear and dispose old children (both geometry & material)
    while (group.children.length > 0) {
      const obj = group.children[0] as THREE.Mesh;
      group.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else if (obj.material) {
        obj.material.dispose();
      }
    }

    const scaleFactor = displayMode === 'spacefill' ? 1.6 : 1.0;

    // Build Atoms
    selectedMolecule.atoms.forEach((atom) => {
      const elementInfo = ELEMENT_COLORS[atom.element] || ELEMENT_COLORS.C;
      const baseRadius = (ELEMENT_RADII[atom.element] || 0.35) * scaleFactor;

      const geometry = new THREE.SphereGeometry(baseRadius, segments, segments);
      const material = new THREE.MeshStandardMaterial({
        color: elementInfo.color,
        roughness: 0.25,
        metalness: atom.element === 'Fe' ? 0.7 : 0.1,
      });

      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.set(atom.x, atom.y, atom.z);
      group.add(sphere);

      // Subtle glow ring for Iron or key atoms
      if (atom.element === 'Fe') {
        const ringGeo = new THREE.RingGeometry(0.7, 0.85, segments);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xf59e0b,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.6,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.set(atom.x, atom.y, atom.z);
        group.add(ring);
      }
    });

    // Build Bonds (only in ball-and-stick mode)
    if (displayMode === 'ball') {
      const bondRadius = 0.08;
      const bondMaterial = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.4,
        metalness: 0.2,
      });

      selectedMolecule.bonds.forEach(([idxA, idxB]) => {
        const atomA = selectedMolecule.atoms[idxA];
        const atomB = selectedMolecule.atoms[idxB];
        if (!atomA || !atomB) return;

        const posA = new THREE.Vector3(atomA.x, atomA.y, atomA.z);
        const posB = new THREE.Vector3(atomB.x, atomB.y, atomB.z);
        const distance = posA.distanceTo(posB);
        const direction = new THREE.Vector3().subVectors(posB, posA).normalize();

        const cylinderGeometry = new THREE.CylinderGeometry(
          bondRadius,
          bondRadius,
          distance,
          isLowPower ? 10 : 14
        );
        const cylinder = new THREE.Mesh(cylinderGeometry, bondMaterial);

        // Position at midpoint
        const midPoint = new THREE.Vector3().addVectors(posA, posB).multiplyScalar(0.5);
        cylinder.position.copy(midPoint);

        // Orient along direction vector
        const upVector = new THREE.Vector3(0, 1, 0);
        const quaternion = new THREE.Quaternion().setFromUnitVectors(upVector, direction);
        cylinder.setRotationFromQuaternion(quaternion);

        group.add(cylinder);
      });
    }

    // Reset rotation gently
    group.rotation.set(0, 0, 0);
  }, [selectedMolecule, displayMode]);

  const handleZoom = (delta: number) => {
    if (!cameraRef.current) return;
    cameraRef.current.position.z = Math.min(Math.max(cameraRef.current.position.z + delta, 4), 15);
  };

  const handleResetCamera = () => {
    if (!cameraRef.current || !moleculeGroupRef.current) return;
    cameraRef.current.position.set(0, 0, 9);
    moleculeGroupRef.current.rotation.set(0, 0, 0);
  };

  // Find unique elements present in this molecule
  const presentElements = Array.from(new Set(selectedMolecule.atoms.map((a) => a.element)));

  return (
    <div className="bg-white rounded-3xl border border-cyan-100 shadow-xl overflow-hidden">
      {/* Molecule Header bar */}
      <div className="p-4 sm:p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 via-white to-cyan-50/50 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200">
              3B Eğitimsel Şematik Molekül Modeli
            </span>
            <span className="text-[11px] text-slate-500">
              Şematik gösterimdir; kristalografik 3B koordinat yerine kavramsal bağ düzenini yansıtır
            </span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 flex items-center gap-3">
            <span>{selectedMolecule.name}</span>
            <span className="text-base font-mono text-cyan-600 font-semibold bg-cyan-50 px-2 py-0.5 rounded-lg border border-cyan-100">
              {selectedMolecule.formula}
            </span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">{selectedMolecule.category}</p>
        </div>

        {/* Molecule Switcher Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100/80 rounded-2xl border border-slate-200">
          {MOLECULES_3D.map((mol) => (
            <button
              key={mol.id}
              onClick={() => setSelectedMoleculeId(mol.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-xl transition-all ${
                selectedMoleculeId === mol.id
                  ? 'bg-white text-cyan-700 shadow-sm font-semibold border border-cyan-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {mol.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D Canvas Area */}
      <div className="relative h-[340px] sm:h-[420px] bg-gradient-to-b from-slate-50/40 via-white to-slate-100/50 cursor-grab active:cursor-grabbing select-none bg-dot-pattern">
        {/* The 3D Canvas Container */}
        <div ref={containerRef} className="w-full h-full" />

        {/* Floating Controls Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm text-xs font-medium text-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600 animate-pulse" />
            <span>Mouse ile çevir & yaklaştır</span>
          </div>
        </div>

        {/* Top-Right Control Toolbar */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 z-10 bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          <button
            onClick={() => setIsAutoRotating(!isAutoRotating)}
            title={isAutoRotating ? 'Dönüşü Durdur' : 'Otomatik Döndür'}
            className={`p-2 rounded-xl text-xs font-medium transition-all ${
              isAutoRotating
                ? 'bg-cyan-100 text-cyan-700 border border-cyan-200'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <RotateCw className={`w-4 h-4 ${isAutoRotating ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={() => setDisplayMode(displayMode === 'ball' ? 'spacefill' : 'ball')}
            title="Görünüm Modu (Çubuk / Boşluk Doldurma)"
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-all"
          >
            <Layers className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleZoom(-1.5)}
            title="Yakınlaştır"
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-all"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleZoom(1.5)}
            title="Uzaklaştır"
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-all"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetCamera}
            title="Kamerayı Sıfırla"
            className="px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Sıfırla
          </button>
        </div>

        {/* Atom Legend / Key */}
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-10 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-slate-200 shadow-md">
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <Info className="w-3 h-3 text-cyan-600" />
            <span>Element Göstergesi (CPK Renk Kodu)</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {presentElements.map((elem) => {
              const info = ELEMENT_COLORS[elem];
              return (
                <div key={elem} className="flex items-center gap-1.5 text-xs text-slate-700">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10 shadow-sm inline-block"
                    style={{ backgroundColor: info.hex }}
                  />
                  <span className="font-medium">{info.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Clinical Biochemistry Explanation Section */}
      <div className="p-4 sm:p-6 bg-slate-50/70 border-t border-slate-100 grid md:grid-cols-2 gap-4 text-sm">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
          <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider text-cyan-700 mb-1">
            Biyokimyasal Yapı & Özellik
          </h4>
          <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
            {selectedMolecule.description}
          </p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-cyan-100">
          <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider text-teal-700 mb-1">
            Klinik Laboratuvardaki Yeri
          </h4>
          <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
            {selectedMolecule.clinicalRole}
          </p>
        </div>
      </div>
    </div>
  );
};
