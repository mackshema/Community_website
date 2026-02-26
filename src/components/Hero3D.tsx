"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
    Points,
    PointMaterial,
    Float,
    Stars,
    MeshDistortMaterial,
    PerspectiveCamera,
    Line,
    Grid
} from '@react-three/drei';
import * as THREE from 'three';

// --- Enhanced Neural Network with Connections ---
function NeuralNetwork() {
    const count = 100;
    const pointsRef = useRef<THREE.Points>(null!);
    const linesRef = useRef<THREE.Group>(null!);

    const nodes = useMemo(() => {
        const pos = [];
        for (let i = 0; i < count; i++) {
            pos.push(new THREE.Vector3(
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10,
                (Math.random() - 0.5) * 10
            ));
        }
        return pos;
    }, []);

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        nodes.forEach((node: THREE.Vector3, i: number) => {
            pos[i * 3] = node.x;
            pos[i * 3 + 1] = node.y;
            pos[i * 3 + 2] = node.z;
        });
        return pos;
    }, [nodes]);

    const connections = useMemo(() => {
        const lines: [THREE.Vector3, THREE.Vector3][] = [];
        for (let i = 0; i < count; i++) {
            for (let j = i + 1; j < count; j++) {
                const dist = nodes[i].distanceTo(nodes[j]);
                if (dist < 2.5) {
                    lines.push([nodes[i], nodes[j]]);
                }
            }
        }
        return lines;
    }, [nodes]);

    useFrame((state: any) => {
        const time = state.clock.getElapsedTime();
        if (pointsRef.current) {
            pointsRef.current.rotation.y = time * 0.05;
        }
        if (linesRef.current) {
            linesRef.current.rotation.y = time * 0.05;
        }
    });

    return (
        <group>
            <Points ref={pointsRef} positions={positions} stride={3}>
                <PointMaterial
                    transparent
                    color="#00ffff"
                    size={0.1}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
            <group ref={linesRef}>
                {connections.map((points: [THREE.Vector3, THREE.Vector3], i: number) => (
                    <Line
                        key={i}
                        points={points}
                        color="#00ffff"
                        lineWidth={0.5}
                        transparent
                        opacity={0.2}
                    />
                ))}
            </group>
        </group>
    );
}

// --- Glowing Data Streams ---
function DataStreams() {
    const count = 40;
    const streams = useMemo(() => {
        return Array.from({ length: count }).map(() => ({
            x: (Math.random() - 0.5) * 20,
            y: (Math.random() - 0.5) * 20,
            z: (Math.random() - 0.5) * 20,
            speed: Math.random() * 0.02 + 0.01,
            length: Math.random() * 2 + 1
        }));
    }, []);

    const ref = useRef<THREE.Group>(null!);

    useFrame(() => {
        if (ref.current) {
            ref.current.children.forEach((child: any, i: number) => {
                const stream = streams[i];
                child.position.y -= stream.speed;
                if (child.position.y < -10) child.position.y = 10;
            });
        }
    });

    return (
        <group ref={ref}>
            {streams.map((s: any, i: number) => (
                <mesh key={i} position={[s.x, s.y, s.z]}>
                    <boxGeometry args={[0.02, s.length, 0.02]} />
                    <meshStandardMaterial
                        color="#9d00ff"
                        emissive="#9d00ff"
                        emissiveIntensity={2}
                        transparent
                        opacity={0.6}
                    />
                </mesh>
            ))}
        </group>
    );
}

// --- Enhanced Cyber Shield ---
function CyberShield() {
    const mesh = useRef<THREE.Mesh>(null!);

    useFrame((state: any) => {
        if (mesh.current) {
            mesh.current.rotation.y = state.clock.getElapsedTime() * 0.3;
            mesh.current.rotation.z = state.clock.getElapsedTime() * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={mesh} position={[4, 0, -2]}>
                <icosahedronGeometry args={[1.5, 1]} />
                <meshStandardMaterial
                    color="#9d00ff"
                    wireframe
                    transparent
                    opacity={0.3}
                    emissive="#9d00ff"
                    emissiveIntensity={1}
                />
                <mesh scale={0.8}>
                    <icosahedronGeometry args={[1.5, 16]} />
                    <MeshDistortMaterial
                        color="#00a8ff"
                        speed={4}
                        distort={0.4}
                        radius={1}
                        emissive="#00a8ff"
                        emissiveIntensity={0.5}
                        transparent
                        opacity={0.4}
                    />
                </mesh>
            </mesh>
        </Float>
    );
}

// --- Parallax Cyber Grid ---
function CyberGrid() {
    return (
        <group position={[0, -5, 0]}>
            <Grid
                infiniteGrid
                fadeDistance={30}
                fadeStrength={5}
                cellSize={1}
                sectionSize={5}
                sectionThickness={1}
                sectionColor="#1e1b4b"
                cellColor="#0f172a"
            />
        </group>
    );
}

// --- Mouse Parallax Wrapper ---
function MouseParallax({ children }: { children: React.ReactNode }) {
    const groupRef = useRef<THREE.Group>(null!);

    useFrame((state: any) => {
        if (groupRef.current) {
            const x = (state.mouse.x * Math.PI) / 20;
            const y = (state.mouse.y * Math.PI) / 20;
            groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y, 0.05);
            groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x, 0.05);
        }
    });

    return <group ref={groupRef}>{children}</group>;
}

export default function Hero3D() {
    return (
        <div className="absolute inset-0 w-full h-full bg-[#030014]">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 2, 12]} fov={50} />
                <color attach="background" args={["#030014"]} />

                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#00ffff" />
                <pointLight position={[-10, 5, -5]} intensity={1} color="#9d00ff" />

                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

                <MouseParallax>
                    <CyberGrid />
                    <NeuralNetwork />
                    <DataStreams />
                    <CyberShield />
                </MouseParallax>

                <fog attach="fog" args={["#030014", 5, 30]} />
            </Canvas>
        </div>
    );
}
