
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';

function ShootingStar() {
    const ref = useRef();
    // Random start position and speed
    const { position, speed } = useMemo(() => {
        const startX = (Math.random() - 0.5) * 40;
        const startY = (Math.random() - 0.5) * 40;
        const startZ = (Math.random() - 0.5) * 20;
        return {
            position: new THREE.Vector3(startX, startY, startZ),
            speed: 0.5 + Math.random() * 1.5
        }
    }, []);

    useFrame((state, delta) => {
        if (!ref.current) return;
        ref.current.position.x -= speed * delta * 10;
        ref.current.position.y -= speed * delta * 5;

        // Reset if out of bounds
        if (ref.current.position.x < -30 || ref.current.position.y < -30) {
            ref.current.position.set(20 + Math.random() * 10, 20 + Math.random() * 10, (Math.random() - 0.5) * 20);
        }
    });

    return (
        <mesh ref={ref} position={position}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#a0c4ff" />
            <Trail width={2} length={8} color={new THREE.Color(0.5, 0.8, 1)} attenuation={(t) => t * t}>
                <meshBasicMaterial color="#a0c4ff" />
            </Trail>
        </mesh>
    );
}

function RotatingStars() {
    const ref = useRef();
    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 15;
        ref.current.rotation.y -= delta / 20;
    });
    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Stars ref={ref} radius={100} depth={50} count={6000} factor={4} saturation={0} fade speed={1} />
        </group>
    );
}

export default function Background() {
    return (
        <div className="absolute inset-0 -z-10 bg-[#050510]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050510]/90 z-0 pointer-events-none" />
            <Canvas camera={{ position: [0, 0, 1] }}>
                <RotatingStars />
                <ShootingStar />
                <ShootingStar />
                <ShootingStar />
                <ShootingStar />
            </Canvas>
        </div>
    );
}
