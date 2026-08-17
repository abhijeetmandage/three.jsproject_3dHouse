import * as THREE from "three";


// =====================================================
// CREATE WALL
// =====================================================

function createWall(
    width: number,
    height: number,
    depth: number,
    x: number,
    y: number,
    z: number
): THREE.Mesh {

    const geometry =
        new THREE.BoxGeometry(
            width,
            height,
            depth
        );

    const material =
        new THREE.MeshStandardMaterial({
            color: 0xd2b48c
        });

    const wall =
        new THREE.Mesh(
            geometry,
            material
        );

    wall.position.set(
        x,
        y,
        z
    );

    wall.castShadow = true;

    wall.receiveShadow = true;

    return wall;
}


// =====================================================
// CREATE GROUND FLOOR
// =====================================================

export function createGroundFloor(
    scene: THREE.Scene
): void {

    const wallHeight = 4;

    const wallThickness = 0.3;

    // Wall center on Y axis
    const wallY = wallHeight / 2;


    // =================================================
    // HOUSE DIMENSIONS
    // =================================================

    const houseWidth = 18;

    const backZ = -6;

    const frontZ = 6;

    const houseDepth =
        frontZ - backZ;

    const houseCenterZ =
        (backZ + frontZ) / 2;


    // =================================================
    // OUTER WALL DEPTH
    //
    // Slightly longer so the side walls overlap
    // with the back/front walls.
    // =================================================

    const outerWallDepth =
        houseDepth + wallThickness;


    // =================================================
    // 1. BACK WALL
    // =================================================

    const backWall =
        createWall(
            houseWidth,        // width
            wallHeight,        // height
            wallThickness,     // depth
            0,                 // x
            wallY,             // y
            backZ              // z
        );

    scene.add(backWall);


    // =================================================
    // 2. LEFT OUTER WALL
    // =================================================

    const leftWall =
        createWall(
            wallThickness,     // width
            wallHeight,        // height
            outerWallDepth,    // depth
            -9,                // x
            wallY,             // y
            houseCenterZ       // z
        );

    scene.add(leftWall);


    // =================================================
    // 3. RIGHT OUTER WALL
    // =================================================

    const rightWall =
        createWall(
            wallThickness,     // width
            wallHeight,        // height
            outerWallDepth,    // depth
            9,                 // x
            wallY,             // y
            houseCenterZ       // z
        );

    scene.add(rightWall);


    // =================================================
    // 4. FRONT WALL OF ROOM 3
    //
    // Porch front remains OPEN.
    // =================================================

    const room3FrontWall =
        createWall(
            8,                 // Room 3 width
            wallHeight,        // height
            wallThickness,     // depth
            -5,                // x
            wallY,             // y
            frontZ             // z
        );

    scene.add(room3FrontWall);


    // =================================================
    // 5. HORIZONTAL WALL
    //
    // Separates:
    // Room 1 / Room 2
    // from
    // Room 3 / Porch
    // =================================================

    const horizontalWall =
        createWall(
            houseWidth,        // complete width
            wallHeight,
            wallThickness,
            0,
            wallY,
            0
        );

    scene.add(horizontalWall);


    // =================================================
    // 6. UPPER VERTICAL WALL
    //
    // Separates Room 1 and Room 2
    // =================================================

    const upperVerticalWall =
        createWall(
            wallThickness,
            wallHeight,
            6,
            0,
            wallY,
            -3
        );

    scene.add(upperVerticalWall);


    // =================================================
    // 7. LOWER VERTICAL WALL
    //
    // Separates Room 3 and Porch.
    //
    // x = -1 means the wall is slightly toward
    // Room 3.
    // =================================================

    const lowerVerticalWall =
        createWall(
            wallThickness,
            wallHeight,
            6.3,
            -1,
            wallY,
            3
        );

    scene.add(lowerVerticalWall);
}