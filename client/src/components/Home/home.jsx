
import './home.css'
import { Canvas } from '@react-three/fiber'
import { Bounds, Center, PresentationControls, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useState } from 'react'

const skeletonParts = {
    skull: [
        'skull',
        'teeth',
        'mandible'
    ],

    spine: [
        'spine_cervical',
        'spine_thoracic',
        'spine_lumbar'
    ],

    thoracicCage: [
        'sternum',
        'ribs_l',
        'ribs_r'
    ],

    upperLimbs: [
        'clavicle_l',
        'clavicle_r',
        'scapula_l',
        'scapula_r',
        'humerus_l',
        'humerus_r',
        'forearm_l',
        'forearm_r',
        'hand_l',
        'hand_r'
    ],

    lowerLimbs: [
        'pelvis',
        'femur_l',
        'femur_r',
        'patella_l',
        'patella_r',
        'lower_leg_l',
        'lower_leg_r',
        'foot_l',
        'foot_r'
    ]
}

const partLabels = {
    all: 'Entire Skeleton',
    skull: 'Skull',
    spine: 'Vertebral Column',
    thoracicCage: 'Thoracic Cage',
    upperLimbs: 'Upper Limbs',
    lowerLimbs: 'Lower Limbs'
}

function Model({ selectedPart }) {
    const { scene } = useGLTF('/anatomy-male.glb')

    useEffect(() => {
        const visibleBones = selectedPart === 'all'
            ? Object.values(skeletonParts).flat()
            : skeletonParts[selectedPart]

        scene.traverse((object) => {
            if (object.isMesh) {
                object.visible = visibleBones.includes(object.name)
            }
        })
    }, [scene, selectedPart])

    return <primitive object={scene} />
}

function Home() {
    const [selectedPart, setSelectedPart] = useState('all')

    return (
        <div className="home-container">

            <div className="human-container">

                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>

                    <ambientLight intensity={1.5} />
                    <directionalLight position={[5, 10, 5]} intensity={2} />

                    <Suspense fallback={null}>

                        <Bounds fit clip margin={1.2}>

                            <PresentationControls
                                global={false}
                                cursor={true}
                                snap={false}
                                speed={1}
                                zoom={1}
                                rotation={[0, 0, 0]}
                                polar={[0, 0]}
                                azimuth={[-Infinity, Infinity]}
                            >
                                <Center>
                                    <Model selectedPart={selectedPart} />
                                </Center>
                            </PresentationControls>

                        </Bounds>

                    </Suspense>

                </Canvas>

            </div>

            <div className="anatomy-info">

                <h1>Human Anatomy</h1>

                <p>
                    Select an anatomical section to explore.
                </p>

                <h3>{partLabels[selectedPart]}</h3>

                <div className="skeleton-controls">

                    <button
                        className={selectedPart === 'all' ? 'active' : ''}
                        onClick={() => setSelectedPart('all')}
                    >
                        Entire Skeleton
                    </button>

                    <button
                        className={selectedPart === 'skull' ? 'active' : ''}
                        onClick={() => setSelectedPart('skull')}
                    >
                        Skull
                    </button>

                    <button
                        className={selectedPart === 'spine' ? 'active' : ''}
                        onClick={() => setSelectedPart('spine')}
                    >
                        Vertebral Column
                    </button>

                    <button
                        className={selectedPart === 'thoracicCage' ? 'active' : ''}
                        onClick={() => setSelectedPart('thoracicCage')}
                    >
                        Thoracic Cage
                    </button>

                    <button
                        className={selectedPart === 'upperLimbs' ? 'active' : ''}
                        onClick={() => setSelectedPart('upperLimbs')}
                    >
                        Upper Limbs
                    </button>

                    <button
                        className={selectedPart === 'lowerLimbs' ? 'active' : ''}
                        onClick={() => setSelectedPart('lowerLimbs')}
                    >
                        Lower Limbs
                    </button>

                </div>

            </div>

        </div>
    )
}

export default Home
