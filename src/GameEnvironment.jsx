import React from 'react';
import { usePlane, useBox } from '@react-three/cannon';

export function Road() {
    const [ref] = usePlane(() => ({
        rotation: [-Math.PI / 2, 0, 0],
        position: [0, 0, 0],
    }));

    return (
        <mesh ref={ref} receiveShadow>
            <planeGeometry args={[100, 100]} />
            <meshStandardMaterial color="#222222" />
        </mesh>
    );
}

export function Curb({ position, args = [2, 0.5, 50] }) {
    const [ref] = useBox(() => ({
        type: 'Static',
        position,
        args,
    }));

    return (
        <mesh ref={ref} castShadow receiveShadow>
            <boxGeometry args={args} />
            <meshStandardMaterial color="#888888" />
        </mesh>
    );
}

export function ParkingSpot({ position }) {
    return (
        <mesh position={[...position, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3, 5]} />
            <meshStandardMaterial color="white" transparent opacity={0.3} />
            <lineSegments>
                <edgesGeometry args={[new THREE.PlaneGeometry(3, 5)]} />
                <lineBasicMaterial color="white" />
            </lineSegments>
        </mesh>
    );
}

export function GameEnvironment() {
    return (
        <>
            <Road />
            {/* Left Curb */}
            <Curb position={[-6, 0.25, 0]} />
            {/* Right Curb */}
            <Curb position={[6, 0.25, 0]} />

            {/* Parking Spot */}
            <mesh position={[4.5, 0.01, -10]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[3, 6]} />
                <meshStandardMaterial color="white" transparent opacity={0.2} />
            </mesh>

            <gridHelper args={[100, 100, "#444", "#333"]} position={[0, 0.01, 0]} />
            <ambientLight intensity={0.5} />
            <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize={[1024, 1024]}
            />
        </>
    );
}
