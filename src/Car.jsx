import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBox } from '@react-three/cannon';

export const Car = forwardRef(({ setCoachMessage, inputs }, ref) => {
    const chassisArgs = [1.5, 0.7, 3.5];

    // Physics setup with professional presentation parameters
    const [chassisBody, chassisApi] = useBox(() => ({
        allowSleep: false,
        args: chassisArgs,
        mass: 550, // Slightly heavier for stability
        linearDamping: 0.1,
        angularDamping: 0.6,
        position: [0, 0.5, 0],
        onCollide: (e) => {
            // Professional feedback for collisions
            if (e.contact.impactVelocity > 2.0) {
                setCoachMessage("COLLISION DETECTED! Points deducted for unsafe operation.");
                setTimeout(() => setCoachMessage(""), 3000);
            }
        }
    }));

    // Velocity tracking
    const velocity = useRef([0, 0, 0]);
    const rotation = useRef([0, 0, 0]);

    useEffect(() => {
        const unsubV = chassisApi.velocity.subscribe(v => (velocity.current = v));
        const unsubR = chassisApi.rotation.subscribe(r => (rotation.current = r));
        return () => {
            unsubV();
            unsubR();
        };
    }, [chassisApi]);

    useImperativeHandle(ref, () => ({
        reset: () => {
            chassisApi.position.set(0, 0.5, 0);
            chassisApi.velocity.set(0, 0, 0);
            chassisApi.angularVelocity.set(0, 0, 0);
            chassisApi.rotation.set(0, 0, 0);
            chassisApi.linearDamping.set(0.1);
        }
    }));

    useFrame((state) => {
        const forwardSpeed = Math.sqrt(velocity.current[0] ** 2 + velocity.current[2] ** 2);
        const isMoving = forwardSpeed > 0.1;

        // 1. FREEZE X and Z ROTATION (Stop Tilting)
        // We force rotation and angular velocity back to zero on X and Z axes
        chassisApi.rotation.set(0, rotation.current[1], 0);
        // Note: We also set angular velocity to avoid drift on frozen axes
        // However, cannon-es might prefer we only set rotation. 
        // Let's also dampen angular velocity on X/Z strictly.

        // 2. GEAR & BRAKE LOGIC (Professional Presentation Rules)
        let appliedForce = 0;
        let targetLinearDamping = 0.1;
        let targetAngularDamping = 0.6;

        if (inputs.gear === 'P') {
            // TOTAL LOCK: No movement allowed
            targetLinearDamping = 0.999;
            targetAngularDamping = 0.999;
            appliedForce = 0;
        } else {
            // GAS: Continuous local force application
            if (inputs.gas) {
                const motorTorque = 18000; // Premium Power
                // D = Forward (-Z), R = Backward (+Z)
                appliedForce = inputs.gear === 'D' ? -motorTorque : motorTorque;
            }

            // BRAKE: Smooth flat stop using high damping
            if (inputs.brake) {
                targetLinearDamping = 0.98;
                targetAngularDamping = 0.98;
            }
        }

        // Apply damping and force
        chassisApi.linearDamping.set(targetLinearDamping);
        chassisApi.angularDamping.set(targetAngularDamping);
        chassisApi.applyLocalForce([0, 0, appliedForce], [0, 0, 0]);

        // 3. SYNCED STEERING (Movement Locked)
        // Direction: Left input (-1) -> Car turns Left (Positive Angular Y)
        // Right input (1) -> Car turns Right (Negative Angular Y)
        const steerLimit = 2.0;
        const steeringMultiplier = Math.min(forwardSpeed / 3.5, 1.0);
        const angularY = -inputs.steering * steerLimit * steeringMultiplier;

        // Reverse steering logic when backing up for realism
        const steerDir = (inputs.gear === 'R' && inputs.gas) ? -1 : 1;
        chassisApi.angularVelocity.set(0, angularY * steerDir, 0);

        // 4. DYNAMIC CAMERA (Cinematic Follow)
        const pos = chassisBody.current.position;
        const verticalOffset = 6.5;
        const distanceOffset = 13 + (forwardSpeed * 0.15);
        state.camera.position.lerp({
            x: pos.x,
            y: pos.y + verticalOffset,
            z: pos.z + distanceOffset
        }, 0.1);
        state.camera.lookAt(pos.x, pos.y, pos.z);
    });

    return (
        <group>
            <mesh ref={chassisBody} castShadow>
                <boxGeometry args={chassisArgs} />
                <meshStandardMaterial color="#FFCC00" />

                {/* Professional Detail: Roof Lights */}
                <mesh position={[0, 0.4, 0]}>
                    <boxGeometry args={[0.5, 0.1, 0.2]} />
                    <meshStandardMaterial color="#222" />
                </mesh>

                {/* Headlights */}
                <mesh position={[0.6, 0.1, -1.8]}>
                    <boxGeometry args={[0.3, 0.2, 0.1]} />
                    <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
                </mesh>
                <mesh position={[-0.6, 0.1, -1.8]}>
                    <boxGeometry args={[0.3, 0.2, 0.1]} />
                    <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
                </mesh>

                {/* Tail Lights */}
                <mesh position={[0.6, 0.1, 1.8]}>
                    <boxGeometry args={[0.3, 0.2, 0.1]} />
                    <meshStandardMaterial color="red" emissive="red" emissiveIntensity={inputs.brake ? 15 : 2} />
                </mesh>
                <mesh position={[-0.6, 0.1, 1.8]}>
                    <boxGeometry args={[0.3, 0.2, 0.1]} />
                    <meshStandardMaterial color="red" emissive="red" emissiveIntensity={inputs.brake ? 15 : 2} />
                </mesh>

                {/* TURN SIGNALS: Verification - Left is -X, Right is +X */}
                {inputs.signal === 'left' && (
                    <mesh position={[-0.8, 0.1, -1.6]}>
                        <sphereGeometry args={[0.18]} />
                        <meshStandardMaterial color="orange" emissive="orange" emissiveIntensity={Math.sin(Date.now() * 0.01) > 0 ? 25 : 0} />
                    </mesh>
                )}
                {inputs.signal === 'right' && (
                    <mesh position={[0.8, 0.1, -1.6]}>
                        <sphereGeometry args={[0.18]} />
                        <meshStandardMaterial color="orange" emissive="orange" emissiveIntensity={Math.sin(Date.now() * 0.01) > 0 ? 25 : 0} />
                    </mesh>
                )}
            </mesh>

            {/* Stylized Wheels */}
            {[[0.8, -0.4, 1.2], [-0.8, -0.4, 1.2], [0.8, -0.4, -1.2], [-0.8, -0.4, -1.2]].map((wPos, i) => (
                <mesh key={i} position={wPos} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.45, 0.45, 0.4, 32]} />
                    <meshStandardMaterial color="#111" />
                </mesh>
            ))}
        </group>
    );
});
