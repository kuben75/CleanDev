"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

export interface SlashSceneProps {
    dark: boolean;
    /** Czy scena ma się renderować (w kadrze i karta aktywna). */
    active: boolean;
    /** Telefony i słabsze GPU: mniej próbek, bez cieni kontaktowych. */
    lite: boolean;
    reducedMotion: boolean;
    onReady?: () => void;
    /** Tryb studia: bufor zostaje po klatce, żeby dało się zapisać render do pliku. */
    capture?: boolean;
}

/** Równoległobok ze znaku "//" (proporcje 1:1 z logo), z zaokrąglonymi narożnikami. */
function createSlashGeometry() {
    const corners: [number, number][] = [
        [0, 0],
        [2.5, 4.5],
        [4, 4.5],
        [1.5, 0],
    ];
    const radius = 0.17;
    const shape = new THREE.Shape();
    const count = corners.length;

    for (let i = 0; i < count; i++) {
        const prev = new THREE.Vector2(...corners[(i + count - 1) % count]);
        const current = new THREE.Vector2(...corners[i]);
        const next = new THREE.Vector2(...corners[(i + 1) % count]);
        const from = current.clone().add(prev.sub(current).normalize().multiplyScalar(radius));
        const to = current.clone().add(next.sub(current).normalize().multiplyScalar(radius));
        if (i === 0) shape.moveTo(from.x, from.y);
        else shape.lineTo(from.x, from.y);
        shape.quadraticCurveTo(current.x, current.y, to.x, to.y);
    }
    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 1.05,
        bevelEnabled: true,
        bevelThickness: 0.16,
        bevelSize: 0.16,
        bevelSegments: 12,
        curveSegments: 18,
    });
    geometry.center();
    geometry.computeVertexNormals();
    return geometry;
}

/** Miękka poświata za obiektami — załamuje się w szkle i daje głębię kadru. */
function createGlowTexture() {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    if (context) {
        const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        gradient.addColorStop(0, "rgba(255,255,255,1)");
        gradient.addColorStop(0.35, "rgba(255,255,255,0.45)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, size, size);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

function Slashes({ dark, lite, reducedMotion, onReady, capture = false }: Omit<SlashSceneProps, "active">) {
    const rig = useRef<THREE.Group>(null);
    const slate = useRef<THREE.Mesh>(null);
    const emerald = useRef<THREE.Group>(null);
    const pointer = useRef({ x: 0, y: 0 });
    const smooth = useRef({ x: 0, y: 0, scroll: 0 });
    const started = useRef<number | null>(null);
    const frames = useRef(0);
    const viewport = useThree((state) => state.viewport);

    const geometry = useMemo(() => createSlashGeometry(), []);
    const glow = useMemo(() => createGlowTexture(), []);
    const stageColor = useMemo(() => new THREE.Color(dark ? "#070b16" : "#f3f5f4"), [dark]);

    useEffect(
        () => () => {
            geometry.dispose();
            glow.dispose();
        },
        [geometry, glow],
    );

    useEffect(() => {
        if (reducedMotion) return;
        const onMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
    }, [reducedMotion]);

    // Znak mieści się w kadrze niezależnie od proporcji płótna
    const fit = Math.min(viewport.width / 8.4, viewport.height / 6.6);

    useFrame((state, delta) => {
        const group = rig.current;
        const a = slate.current;
        const b = emerald.current;
        if (!group || !a || !b) return;

        frames.current += 1;
        if (frames.current === 3) onReady?.();

        const now = state.clock.elapsedTime;
        if (started.current === null) started.current = now;
        const t = now - started.current;

        const intro = reducedMotion ? 1 : easeOutExpo(clamp01(t / 2.2));
        const scrollTarget = reducedMotion ? 0 : clamp01(window.scrollY / Math.max(window.innerHeight, 1));
        const k = 1 - Math.exp(-delta * 4);
        const s = smooth.current;
        s.x += (pointer.current.x - s.x) * k;
        s.y += (pointer.current.y - s.y) * k;
        s.scroll += (scrollTarget - s.scroll) * (1 - Math.exp(-delta * 7));

        const drift = reducedMotion ? 0 : 1;

        // Cały znak: lekki obrót 3/4, reaguje na kursor i przewijanie
        group.rotation.y = -0.3 + Math.sin(t * 0.32) * 0.09 * drift + s.x * 0.16 + s.scroll * 1.15 + (1 - intro) * -1.6;
        group.rotation.x = 0.1 + Math.cos(t * 0.27) * 0.04 * drift - s.y * 0.08 + s.scroll * 0.35;
        group.rotation.z = (1 - intro) * 0.35;
        group.position.y = s.scroll * 1.4;

        // Ukośniki: wjeżdżają z przeciwnych stron, potem unoszą się w przeciwfazie
        const spread = 0.42 + s.scroll * 1.6;
        a.position.set(-1.25, Math.sin(t * 0.7) * 0.09 * drift - (1 - intro) * 7, -spread);
        b.position.set(1.25, Math.sin(t * 0.7 + 2.1) * 0.09 * drift + (1 - intro) * 7, spread);
        a.rotation.y = (1 - intro) * 1.2;
        b.rotation.y = (1 - intro) * -1.2 + Math.sin(t * 0.45) * 0.05 * drift;
    });

    return (
        <>
            <mesh position={[0, 0.1, -5]} scale={Math.min(viewport.width, viewport.height) * 1.3} renderOrder={-1} visible={!capture}>
                <planeGeometry />
                <meshBasicMaterial
                    map={glow}
                    color={dark ? "#10b981" : "#6ee7b7"}
                    transparent
                    opacity={dark ? 0.62 : 0.5}
                    depthWrite={false}
                    toneMapped={false}
                />
            </mesh>

            <group ref={rig} scale={fit}>
                <mesh ref={slate} geometry={geometry}>
                    <meshPhysicalMaterial
                        color={dark ? "#172036" : "#0f172a"}
                        metalness={0.9}
                        roughness={0.2}
                        clearcoat={1}
                        clearcoatRoughness={0.08}
                        envMapIntensity={dark ? 1.5 : 1.15}
                    />
                </mesh>

                <group ref={emerald}>
                    {/* Szmaragdowy rdzeń zatopiony w bloku szkła — to on załamuje się w ściankach */}
                    <mesh geometry={geometry} scale={[0.74, 0.88, 0.42]}>
                        <meshPhysicalMaterial
                            color="#10b981"
                            emissive="#10b981"
                            emissiveIntensity={dark ? 0.85 : 0.3}
                            roughness={0.38}
                            metalness={0.1}
                            envMapIntensity={0.6}
                        />
                    </mesh>
                    <mesh geometry={geometry}>
                    <MeshTransmissionMaterial
                        background={stageColor}
                        color={dark ? "#a7f3d0" : "#bbf7d9"}
                        attenuationColor="#34d399"
                        attenuationDistance={dark ? 6 : 4.5}
                        transmission={1}
                        thickness={0.6}
                        roughness={0.04}
                        ior={1.32}
                        chromaticAberration={lite ? 0.12 : 0.28}
                        anisotropicBlur={0.25}
                        distortion={0.1}
                        distortionScale={0.35}
                        temporalDistortion={reducedMotion ? 0 : 0.08}
                        clearcoat={1}
                        clearcoatRoughness={0.05}
                        samples={lite ? 4 : 8}
                        resolution={lite ? 256 : 640}
                        backside={!lite}
                        backsideThickness={0.35}
                        envMapIntensity={dark ? 1.8 : 1.15}
                    />
                    </mesh>
                </group>
            </group>

            {!lite && (
                <ContactShadows
                    position={[0, -3.25 * fit, 0]}
                    scale={18}
                    far={7}
                    blur={2.8}
                    opacity={dark ? 0.55 : 0.3}
                    resolution={256}
                    color={dark ? "#000000" : "#0f172a"}
                />
            )}

            {/* Studio: softboxy zamiast pliku HDR — zero dodatkowych pobrań */}
            <Environment key={dark ? "dark" : "light"} resolution={lite ? 256 : 512} frames={1}>
                <color attach="background" args={[dark ? "#04060c" : "#c9d3cf"]} />
                <Lightformer form="rect" intensity={dark ? 7 : 5} position={[0, 6, -1]} rotation-x={Math.PI / 2} scale={[12, 5, 1]} />
                <Lightformer form="rect" intensity={dark ? 3.5 : 2.5} position={[-7, 1.5, 2]} rotation-y={Math.PI / 2} scale={[9, 2.2, 1]} />
                <Lightformer form="rect" intensity={dark ? 4 : 2} color="#34d399" position={[7, -0.5, 1]} rotation-y={-Math.PI / 2} scale={[7, 1.4, 1]} />
                <Lightformer form="rect" intensity={dark ? 2.5 : 2} position={[0, -5, 3]} rotation-x={-Math.PI / 2} scale={[8, 3, 1]} />
                <Lightformer form="ring" intensity={dark ? 5 : 3} position={[2, 2, 8]} scale={2.6} />
                {/* Pasy świetlne za kamerą: dają smugi odbić na płaskich ściankach */}
                {[-6, -3.6, -1.2, 1.2, 3.6, 6].map((x) => (
                    <Lightformer key={x} form="rect" intensity={dark ? 1.6 : 1.1} position={[x, 1, 9]} rotation-z={0.5} scale={[0.5, 9, 1]} />
                ))}
            </Environment>
        </>
    );
}

export default function SlashScene({ active, capture = false, ...props }: SlashSceneProps) {
    return (
        <Canvas
            frameloop={active ? "always" : "never"}
            dpr={capture ? 2 : props.lite ? [1, 1.5] : [1, 2]}
            camera={{ fov: 30, position: [0, 0, 13], near: 0.1, far: 60 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: capture }}
            onCreated={({ gl }) => {
                gl.toneMapping = THREE.NeutralToneMapping;
                gl.toneMappingExposure = 1.05;
            }}
            style={{ pointerEvents: "none" }}
            aria-hidden="true"
        >
            <Slashes {...props} capture={capture} />
        </Canvas>
    );
}
