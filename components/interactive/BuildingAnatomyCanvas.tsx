"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type AnatomyLayerId =
  | "foundation"
  | "structure"
  | "envelope"
  | "services"
  | "interiors"
  | "complete";

interface BuildingAnatomyCanvasProps {
  activeLayer: AnatomyLayerId;
  exploded: boolean;
}

export default function BuildingAnatomyCanvas({
  activeLayer,
  exploded,
}: BuildingAnatomyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ activeLayer, exploded });

  useEffect(() => {
    stateRef.current = { activeLayer, exploded };
  }, [activeLayer, exploded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1A1917");

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(7.4, 5.4, 8.2);
    camera.lookAt(0, 0.9, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // Architectural studio lighting
    const ambientLight = new THREE.AmbientLight("#f5f2eb", 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight("#fff6e8", 1.35);
    keyLight.position.set(8, 12, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#b8522e", 0.55);
    rimLight.position.set(-8, 4, -6);
    scene.add(rimLight);

    // Ground datum grid
    const grid = new THREE.GridHelper(12, 16, 0x45413b, 0x2c2925);
    grid.position.y = -0.55;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Helper for layer groups with base Y position and exploded offset
    type LayerEntry = {
      id: AnatomyLayerId;
      group: THREE.Group;
      baseY: number;
      explodedY: number;
      meshes: THREE.Mesh[];
    };

    const layers: LayerEntry[] = [];

    const makeMaterial = (hex: string, opacity = 1, transparent = false) =>
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.72,
        metalness: 0.12,
        opacity,
        transparent,
      });

    // 1. Foundation
    const foundationGroup = new THREE.Group();
    const foundationMeshes: THREE.Mesh[] = [];
    const footingMat = makeMaterial("#78736A");
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.35, 3.6), footingMat);
    plinth.position.y = -0.35;
    foundationGroup.add(plinth);
    foundationMeshes.push(plinth);

    const pileGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.65, 16);
    const pileCoords: [number, number][] = [
      [-2.1, -1.3],
      [0, -1.3],
      [2.1, -1.3],
      [-2.1, 1.3],
      [0, 1.3],
      [2.1, 1.3],
    ];
    for (const [px, pz] of pileCoords) {
      const pile = new THREE.Mesh(pileGeo, footingMat);
      pile.position.set(px, -0.78, pz);
      foundationGroup.add(pile);
      foundationMeshes.push(pile);
    }
    rootGroup.add(foundationGroup);
    layers.push({
      id: "foundation",
      group: foundationGroup,
      baseY: 0,
      explodedY: -0.9,
      meshes: foundationMeshes,
    });

    // 2. Structural Framework
    const structureGroup = new THREE.Group();
    const structureMeshes: THREE.Mesh[] = [];
    const concreteMat = makeMaterial("#A59F94");
    const steelMat = makeMaterial("#383531");

    const coreWall = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 2.8), concreteMat);
    coreWall.position.set(-1.3, 0.9, 0);
    structureGroup.add(coreWall);
    structureMeshes.push(coreWall);

    const colGeo = new THREE.BoxGeometry(0.16, 2.15, 0.16);
    const colCoords: [number, number][] = [
      [2.2, -1.3],
      [2.2, 1.3],
      [0.4, -1.3],
      [0.4, 1.3],
    ];
    for (const [cx, cz] of colCoords) {
      const col = new THREE.Mesh(colGeo, steelMat);
      col.position.set(cx, 0.9, cz);
      structureGroup.add(col);
      structureMeshes.push(col);
    }

    const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.24, 3.8), concreteMat);
    roofSlab.position.set(0.2, 2.05, 0);
    structureGroup.add(roofSlab);
    structureMeshes.push(roofSlab);

    rootGroup.add(structureGroup);
    layers.push({
      id: "structure",
      group: structureGroup,
      baseY: 0,
      explodedY: 0.1,
      meshes: structureMeshes,
    });

    // 3. Walls & Envelope
    const envelopeGroup = new THREE.Group();
    const envelopeMeshes: THREE.Mesh[] = [];
    const stoneMat = makeMaterial("#D8D1C4");
    const glassMat = new THREE.MeshStandardMaterial({
      color: "#9DB2B8",
      roughness: 0.15,
      metalness: 0.25,
      transparent: true,
      opacity: 0.38,
    });

    const northStoneWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.95, 0.18), stoneMat);
    northStoneWall.position.set(-0.1, 0.85, -1.65);
    envelopeGroup.add(northStoneWall);
    envelopeMeshes.push(northStoneWall);

    const eastGlass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.85, 3.1), glassMat);
    eastGlass.position.set(2.42, 0.85, 0);
    envelopeGroup.add(eastGlass);
    envelopeMeshes.push(eastGlass);

    const southGlass = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.85, 0.06), glassMat);
    southGlass.position.set(0.7, 0.85, 1.6);
    envelopeGroup.add(southGlass);
    envelopeMeshes.push(southGlass);

    rootGroup.add(envelopeGroup);
    layers.push({
      id: "envelope",
      group: envelopeGroup,
      baseY: 0,
      explodedY: 1.1,
      meshes: envelopeMeshes,
    });

    // 4. Building Services (MEP)
    const servicesGroup = new THREE.Group();
    const servicesMeshes: THREE.Mesh[] = [];
    const mepMat = makeMaterial("#B8522E");

    const mainTrunk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 0.28), mepMat);
    mainTrunk.position.set(0.3, 1.78, -0.45);
    servicesGroup.add(mainTrunk);
    servicesMeshes.push(mainTrunk);

    const riserShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.85, 14), mepMat);
    riserShaft.position.set(-0.7, 0.88, -0.9);
    servicesGroup.add(riserShaft);
    servicesMeshes.push(riserShaft);

    const radiantBar1 = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.04, 0.08), mepMat);
    radiantBar1.position.set(0.5, -0.1, 0.5);
    servicesGroup.add(radiantBar1);
    servicesMeshes.push(radiantBar1);

    const radiantBar2 = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.04, 0.08), mepMat);
    radiantBar2.position.set(0.5, -0.1, -0.2);
    servicesGroup.add(radiantBar2);
    servicesMeshes.push(radiantBar2);

    rootGroup.add(servicesGroup);
    layers.push({
      id: "services",
      group: servicesGroup,
      baseY: 0,
      explodedY: 2.0,
      meshes: servicesMeshes,
    });

    // 5. Interior Finishes
    const interiorsGroup = new THREE.Group();
    const interiorsMeshes: THREE.Mesh[] = [];
    const oakMat = makeMaterial("#8E6B49");
    const travertineMat = makeMaterial("#E4DDD0");

    const oakPartition = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.8, 2.2), oakMat);
    oakPartition.position.set(0.25, 0.8, 0.15);
    interiorsGroup.add(oakPartition);
    interiorsMeshes.push(oakPartition);

    const islandPlinth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.52, 0.65), travertineMat);
    islandPlinth.position.set(1.3, 0.18, 0.45);
    interiorsGroup.add(islandPlinth);
    interiorsMeshes.push(islandPlinth);

    const stairStep = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.12, 0.75), oakMat);
    stairStep.position.set(-0.35, 0.45, 0.85);
    interiorsGroup.add(stairStep);
    interiorsMeshes.push(stairStep);

    rootGroup.add(interiorsGroup);
    layers.push({
      id: "interiors",
      group: interiorsGroup,
      baseY: 0,
      explodedY: 2.8,
      meshes: interiorsMeshes,
    });

    // Orbit drag interaction
    let isDragging = false;
    let prevX = 0;
    let targetRotY = -0.52;
    let currentRotY = -0.52;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      targetRotY += dx * 0.008;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      const { activeLayer: layerNow, exploded: explodedNow } = stateRef.current;

      if (!isDragging && !prefersReduced) {
        targetRotY += 0.0018;
      }
      currentRotY += (targetRotY - currentRotY) * 0.08;
      rootGroup.rotation.y = currentRotY;

      for (const entry of layers) {
        const targetY = explodedNow ? entry.explodedY : entry.baseY;
        entry.group.position.y += (targetY - entry.group.position.y) * 0.1;

        const isFocused = layerNow === "complete" || layerNow === entry.id;
        for (const mesh of entry.meshes) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (entry.id === "envelope" && mat.color.getHexString() === "9db2b8") {
            mat.opacity = isFocused ? 0.42 : 0.12;
          } else {
            mat.transparent = !isFocused;
            mat.opacity = isFocused ? 1 : 0.22;
          }
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D architectural building anatomy visualization. Drag horizontally to orbit."
      className="w-full h-[380px] sm:h-[460px] lg:h-[520px] cursor-grab active:cursor-grabbing touch-pan-y"
    />
  );
}
