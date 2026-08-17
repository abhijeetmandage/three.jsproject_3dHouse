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
  z: number,
): THREE.Mesh {
  const geometry = new THREE.BoxGeometry(width, height, depth);

  const material = new THREE.MeshStandardMaterial({
    color: 0xd2b48c,
  });

  const wall = new THREE.Mesh(geometry, material);

  wall.position.set(x, y, z);

  wall.castShadow = true;

  wall.receiveShadow = true;

  return wall;
}

// =====================================================
// CREATE ROOM 1 DOOR
// =====================================================

function createRoom1Door(scene: THREE.Scene): THREE.Group {

    const doorWidth = 1.1;
    const doorHeight = 2.5;
    const doorThickness = 0.12;

    const doorGeometry =
        new THREE.BoxGeometry(
            doorWidth,
            doorHeight,
            doorThickness
        );

    const doorMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x6b3e26
        });

    // Door group = hinge
    const doorGroup =
        new THREE.Group();

    // Actual door
    const door =
        new THREE.Mesh(
            doorGeometry,
            doorMaterial
        );

    // Move door so its LEFT side is at the hinge
    door.position.x =
        doorWidth / 2;

    door.position.y =
        doorHeight / 2;

    door.castShadow = true;
    door.receiveShadow = true;

    doorGroup.add(door);

    // Position hinge
    doorGroup.position.set(
        -0.75 - doorWidth / 2,
        0,
        -0.08
    );

    scene.add(doorGroup);

    return doorGroup;
}
// =====================================================
// CREATE ROOM 2 DOOR
// =====================================================

function createRoom2Door(scene: THREE.Scene): THREE.Group {

    const doorWidth = 1.1;
    const doorHeight = 2.5;
    const doorThickness = 0.12;

    const doorGeometry =
        new THREE.BoxGeometry(
            doorWidth,
            doorHeight,
            doorThickness
        );

    const doorMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x6b3e26
        });

    const doorGroup =
        new THREE.Group();

    const door =
        new THREE.Mesh(
            doorGeometry,
            doorMaterial
        );

    door.position.x =
        doorWidth / 2;

    door.position.y =
        doorHeight / 2;

    door.castShadow = true;
    door.receiveShadow = true;

    doorGroup.add(door);

    doorGroup.position.set(
        1.8 - doorWidth / 2,
        0,
        -0.08
    );

    scene.add(doorGroup);

    return doorGroup;
}

// =====================================================
// CREATE ROOM 3 DOOR
// =====================================================

// =====================================================
// CREATE ROOM 3 DOOR
// =====================================================

function createRoom3Door(scene: THREE.Scene): THREE.Group {

    const doorWidth = 1.1;
    const doorHeight = 2.5;
    const doorThickness = 0.12;

    // =========================================
    // DOOR GROUP = HINGE / PIVOT
    // =========================================

    const doorGroup = new THREE.Group();

    // =========================================
    // DOOR GEOMETRY
    //
    // Normal BoxGeometry:
    // X = width
    // Y = height
    // Z = thickness
    //
    // We need Door 3 width along Z.
    // Therefore create geometry as:
    // X = thickness
    // Y = height
    // Z = width
    // =========================================

    const doorGeometry = new THREE.BoxGeometry(
        doorThickness,  // X
        doorHeight,     // Y
        doorWidth       // Z
    );

    const doorMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x6b3e26
        });

    const door = new THREE.Mesh(
        doorGeometry,
        doorMaterial
    );

    // =========================================
    // MOVE DOOR RELATIVE TO HINGE
    //
    // Hinge = Z = 2.4
    //
    // Door extends:
    // Z = 2.4 -> 3.5
    // =========================================

    door.position.set(
        0,
        doorHeight / 2,
        doorWidth / 2
    );

    door.castShadow = true;
    door.receiveShadow = true;

    doorGroup.add(door);

    // =========================================
    // HINGE POSITION
    // =========================================

    doorGroup.position.set(
        -1.6,
        0,
        2.4
    );

    // =========================================
    // INITIAL STATE
    // =========================================

    doorGroup.rotation.y = 0;

    doorGroup.userData.isOpen = false;
    doorGroup.userData.targetRotation = 0;

    // =========================================
    // ADD TO SCENE
    // =========================================

    scene.add(doorGroup);

    return doorGroup;
}
// =====================================================
// CREATE WINDOW 1 (Room 3 front wall, porch side)
// =====================================================

function createWindow1(scene: THREE.Scene): void {
  const windowWidth = 1.1;
  const windowHeight = 1.3;
  const windowThickness = 0.05;

  const glassGeometry = new THREE.BoxGeometry(
    windowWidth,
    windowHeight,
    windowThickness,
  );

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0xa8d8f0,
    transparent: true,
    opacity: 0.5,
  });

  const glass = new THREE.Mesh(glassGeometry, glassMaterial);

  // Centered in the opening: x matches window1CenterX,
  // y is vertical middle between sill and lintel
  const centerY = 1.0 + 1.4 / 2; // 1.7

  glass.position.set(-5.2, centerY, 5.92); // slightly inset from wall face

  scene.add(glass);
}

// =====================================================
// CREATE WINDOW 2 (right of Room 2 door)
// =====================================================

function createWindow2(scene: THREE.Scene): void {
  const windowWidth = 1.1;
  const windowHeight = 1.3;
  const windowThickness = 0.05;

  const glassGeometry = new THREE.BoxGeometry(
    windowWidth,
    windowHeight,
    windowThickness,
  );

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0xa8d8f0,
    transparent: true,
    opacity: 0.5,
  });

  const glass = new THREE.Mesh(glassGeometry, glassMaterial);

  const centerY = 1.0 + 1.4 / 2; // 1.7

  glass.position.set(5.7, centerY, -0.08); // matches horizontal wall's z=0 plane, slightly offset

  scene.add(glass);
}

// =====================================================
// CREATE GROUND FLOOR
// =====================================================

// =====================================================
// CREATE BACK WALL WINDOWS (Room 1 + Room 2)
// =====================================================

function createBackWindows(scene: THREE.Scene): void {
  const windowWidth = 1.1;
  const windowHeight = 1.3;
  const windowThickness = 0.05;
  const centerY = 1.0 + 1.4 / 2; // 1.7

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0xa8d8f0,
    transparent: true,
    opacity: 0.5,
  });

  // Window A — Room 1
  const glassA = new THREE.Mesh(
    new THREE.BoxGeometry(windowWidth, windowHeight, windowThickness),
    glassMaterial,
  );
  glassA.position.set(-4.5, centerY, -5.92); // slightly inset from backZ = -6

  scene.add(glassA);

  // Window B — Room 2
  const glassB = new THREE.Mesh(
    new THREE.BoxGeometry(windowWidth, windowHeight, windowThickness),
    glassMaterial,
  );
  glassB.position.set(4.5, centerY, -5.92);

  scene.add(glassB);
}

export function createGroundFloor(scene: THREE.Scene): THREE.Group[] {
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

  const houseDepth = frontZ - backZ;

  const houseCenterZ = (backZ + frontZ) / 2;

  // =================================================
  // OUTER WALL DEPTH
  //
  // Slightly longer so the side walls overlap
  // with the back/front walls.
  // =================================================

  const outerWallDepth = houseDepth + wallThickness;

  // =================================================
  // 1. BACK WALL
  //
  // Split with two window openings:
  // - Window A centered on Room 1 (x = -4.5)
  // - Window B centered on Room 2 (x = 4.5)
  // Wall spans x = -9 to x = 9
  // =================================================

  const backWallStart = -9;
  const backWallEnd = 9;

  const windowBackWidth = 1.2;

  const windowACenterX = -4.5; // middle of Room 1
  const windowAGapStart = windowACenterX - windowBackWidth / 2; // -5.1
  const windowAGapEnd = windowACenterX + windowBackWidth / 2; // -3.9

  const windowBCenterX = 4.5; // middle of Room 2
  const windowBGapStart = windowBCenterX - windowBackWidth / 2; // 3.9
  const windowBGapEnd = windowBCenterX + windowBackWidth / 2; // 5.1

  const windowBackSillHeight = 1.0;
  const windowBackOpeningHeight = 1.4;
  const windowBackTopY = windowBackSillHeight + windowBackOpeningHeight; // 2.4
  const windowBackLintelHeight = wallHeight - windowBackTopY;

  // ---- Segment LEFT — backWallStart to Window A ----
  const backSegLeftWidth = windowAGapStart - backWallStart; // 3.9
  const backSegLeftCenterX = (backWallStart + windowAGapStart) / 2; // -7.05

  const backWallLeft = createWall(
    backSegLeftWidth,
    wallHeight,
    wallThickness,
    backSegLeftCenterX,
    wallY,
    backZ,
  );

  scene.add(backWallLeft);

  // ---- Segment MIDDLE — Window A to Window B ----
  const backSegMiddleWidth = windowBGapStart - windowAGapEnd; // 7.8
  const backSegMiddleCenterX = (windowAGapEnd + windowBGapStart) / 2; // 0

  const backWallMiddle = createWall(
    backSegMiddleWidth,
    wallHeight,
    wallThickness,
    backSegMiddleCenterX,
    wallY,
    backZ,
  );

  scene.add(backWallMiddle);

  // ---- Segment RIGHT — Window B to backWallEnd ----
  const backSegRightWidth = backWallEnd - windowBGapEnd; // 3.9
  const backSegRightCenterX = (windowBGapEnd + backWallEnd) / 2; // 7.05

  const backWallRight = createWall(
    backSegRightWidth,
    wallHeight,
    wallThickness,
    backSegRightCenterX,
    wallY,
    backZ,
  );

  scene.add(backWallRight);

  // ---- Sills (below each window) ----
  const windowASillWall = createWall(
    windowBackWidth,
    windowBackSillHeight,
    wallThickness,
    windowACenterX,
    windowBackSillHeight / 2,
    backZ,
  );

  scene.add(windowASillWall);

  const windowBSillWall = createWall(
    windowBackWidth,
    windowBackSillHeight,
    wallThickness,
    windowBCenterX,
    windowBackSillHeight / 2,
    backZ,
  );

  scene.add(windowBSillWall);

  // ---- Lintels (above each window) ----
  const windowALintelWall = createWall(
    windowBackWidth,
    windowBackLintelHeight,
    wallThickness,
    windowACenterX,
    windowBackTopY + windowBackLintelHeight / 2,
    backZ,
  );

  scene.add(windowALintelWall);

  const windowBLintelWall = createWall(
    windowBackWidth,
    windowBackLintelHeight,
    wallThickness,
    windowBCenterX,
    windowBackTopY + windowBackLintelHeight / 2,
    backZ,
  );

  scene.add(windowBLintelWall);

  // =================================================
  // 2. LEFT OUTER WALL
  // =================================================

  const leftWall = createWall(
    wallThickness, // width
    wallHeight, // height
    outerWallDepth, // depth
    -9, // x
    wallY, // y
    houseCenterZ, // z
  );

  scene.add(leftWall);

  // =================================================
  // 3. RIGHT OUTER WALL
  // =================================================

  const rightWall = createWall(
    wallThickness, // width
    wallHeight, // height
    outerWallDepth, // depth
    9, // x
    wallY, // y
    houseCenterZ, // z
  );

  scene.add(rightWall);

  // =================================================
  // 4. FRONT WALL OF ROOM 3
  //
  // Porch front remains OPEN.
  // Split with a window opening at the middle.
  // Wall spans x = -8.9 to x = -1.5
  // =================================================

  const room3WallStart = -8.9;
  const room3WallEnd = -1.5;

  const window1Width = 1.2;
  const window1CenterX = (room3WallStart + room3WallEnd) / 2; // -5.2, middle
  const window1GapStart = window1CenterX - window1Width / 2; // -5.8
  const window1GapEnd = window1CenterX + window1Width / 2; // -4.6

  const window1SillHeight = 1.0; // wall height below window
  const window1OpeningHeight = 1.4; // window opening height
  const window1TopY = window1SillHeight + window1OpeningHeight; // 2.4
  const window1LintelHeight = wallHeight - window1TopY; // wall height above window

  // -------------------------------------------------
  // SEGMENT LEFT — room3WallStart to window
  // -------------------------------------------------

  const room3SegmentLeftWidth = window1GapStart - room3WallStart; // 3.1
  const room3SegmentLeftCenterX = (room3WallStart + window1GapStart) / 2; // -7.35

  const room3FrontWallLeft = createWall(
    room3SegmentLeftWidth,
    wallHeight,
    wallThickness,
    room3SegmentLeftCenterX,
    wallY,
    frontZ,
  );

  scene.add(room3FrontWallLeft);

  // -------------------------------------------------
  // SEGMENT RIGHT — window to room3WallEnd
  // -------------------------------------------------

  const room3SegmentRightWidth = room3WallEnd - window1GapEnd; // 3.1
  const room3SegmentRightCenterX = (window1GapEnd + room3WallEnd) / 2; // -3.05

  const room3FrontWallRight = createWall(
    room3SegmentRightWidth,
    wallHeight,
    wallThickness,
    room3SegmentRightCenterX,
    wallY,
    frontZ,
  );

  scene.add(room3FrontWallRight);

  // -------------------------------------------------
  // SILL — wall piece BELOW window
  // -------------------------------------------------

  const window1SillWall = createWall(
    window1Width,
    window1SillHeight,
    wallThickness,
    window1CenterX,
    window1SillHeight / 2,
    frontZ,
  );

  scene.add(window1SillWall);

  // -------------------------------------------------
  // LINTEL — wall piece ABOVE window
  // -------------------------------------------------

  const window1LintelWall = createWall(
    window1Width,
    window1LintelHeight,
    wallThickness,
    window1CenterX,
    window1TopY + window1LintelHeight / 2,
    frontZ,
  );

  scene.add(window1LintelWall);

  // =================================================
  // 5. HORIZONTAL WALL
  //
  // Separates:
  // Room 1 / Room 2
  // from
  // Room 3 / Porch
  //
  // Room 1 door -> LEFT of corner (x < 0, Room 1 side)
  // Room 2 door -> RIGHT of corner (x > 0, Room 2 side)
  // =================================================

  const doorWidth = 1.2;

  // ---- Room 1 door ----
  const room1DoorCenterX = -0.75;
  const room1DoorGapStart = room1DoorCenterX - doorWidth / 2; // -1.35
  const room1DoorGapEnd = room1DoorCenterX + doorWidth / 2; // -0.15

  // ---- Room 2 door ----
  const room2DoorWidth = 1.2;
  const room2DoorCenterX = 1.8;
  const room2DoorGapStart = room2DoorCenterX - room2DoorWidth / 2; // 2.4
  const room2DoorGapEnd = room2DoorCenterX + room2DoorWidth / 2; // 3.6

  // -------------------------------------------------
  // SEGMENT A — left wall to Room 1 door
  // -------------------------------------------------

  const segmentAWidth = room1DoorGapStart - -9; // 7.65
  const segmentACenterX = (-9 + room1DoorGapStart) / 2; // -5.175

  const horizontalWallSegmentA = createWall(
    segmentAWidth,
    wallHeight,
    wallThickness,
    segmentACenterX,
    wallY,
    0,
  );

  scene.add(horizontalWallSegmentA);

  // -------------------------------------------------
  // SEGMENT B — between Room 1 door and Room 2 door
  // (crosses the Room1/Room2 corner wall at x=0)
  // -------------------------------------------------

  const segmentBWidth = room2DoorGapStart - room1DoorGapEnd; // 2.55
  const segmentBCenterX = (room1DoorGapEnd + room2DoorGapStart) / 2; // 1.125

  const horizontalWallSegmentB = createWall(
    segmentBWidth,
    wallHeight,
    wallThickness,
    segmentBCenterX,
    wallY,
    0,
  );

  scene.add(horizontalWallSegmentB);

  // -------------------------------------------------
  // SEGMENT C — Room 2 door to right wall
  //
  // Available space: x = 2.4 to x = 9 (width 6.6)
  // Split further to add a window at its middle (x = 5.7)
  // -------------------------------------------------

  const segmentCStart = room2DoorGapEnd; // 2.4
  const segmentCEnd = 9;

  const window2Width = 1.2;
  const window2CenterX = (segmentCStart + segmentCEnd) / 2; // 5.7, middle
  const window2GapStart = window2CenterX - window2Width / 2; // 5.1
  const window2GapEnd = window2CenterX + window2Width / 2; // 6.3

  const window2SillHeight = 1.0;
  const window2OpeningHeight = 1.4;
  const window2TopY = window2SillHeight + window2OpeningHeight; // 2.4
  const window2LintelHeight = wallHeight - window2TopY;

  // ---- Wall piece LEFT of window ----
  const segmentC_LeftWidth = window2GapStart - segmentCStart; // 2.7
  const segmentC_LeftCenterX = (segmentCStart + window2GapStart) / 2; // 3.75

  const horizontalWallSegmentC_Left = createWall(
    segmentC_LeftWidth,
    wallHeight,
    wallThickness,
    segmentC_LeftCenterX,
    wallY,
    0,
  );

  scene.add(horizontalWallSegmentC_Left);

  // ---- Wall piece RIGHT of window ----
  const segmentC_RightWidth = segmentCEnd - window2GapEnd; // 2.7
  const segmentC_RightCenterX = (window2GapEnd + segmentCEnd) / 2; // 7.65

  const horizontalWallSegmentC_Right = createWall(
    segmentC_RightWidth,
    wallHeight,
    wallThickness,
    segmentC_RightCenterX,
    wallY,
    0,
  );

  scene.add(horizontalWallSegmentC_Right);

  // ---- Sill (below window) ----
  const window2SillWall = createWall(
    window2Width,
    window2SillHeight,
    wallThickness,
    window2CenterX,
    window2SillHeight / 2,
    0,
  );

  scene.add(window2SillWall);

  // ---- Lintel (above window) ----
  const window2LintelWall = createWall(
    window2Width,
    window2LintelHeight,
    wallThickness,
    window2CenterX,
    window2TopY + window2LintelHeight / 2,
    0,
  );

  scene.add(window2LintelWall);

  // -------------------------------------------------
  // TOP PART ABOVE ROOM 1 DOOR
  // -------------------------------------------------

  const room1DoorTopWall = createWall(
    doorWidth,
    wallHeight - 2.5,
    wallThickness,
    room1DoorCenterX, // -0.75
    3.25,
    0,
  );

  scene.add(room1DoorTopWall);

  // -------------------------------------------------
  // TOP PART ABOVE ROOM 2 DOOR
  // -------------------------------------------------

  const room2DoorTopWall = createWall(
    room2DoorWidth,
    wallHeight - 2.5,
    wallThickness,
    room2DoorCenterX, // 3.0
    3.25,
    0,
  );

  scene.add(room2DoorTopWall);

  // =================================================
  // 6. UPPER VERTICAL WALL
  //
  // Separates Room 1 and Room 2
  // =================================================

  const upperVerticalWall = createWall(
    wallThickness,
    wallHeight,
    6,
    0,
    wallY,
    -3,
  );

  scene.add(upperVerticalWall);

  // =================================================
  // 7. LOWER VERTICAL WALL
  //
  // Separates Room 3 and Porch.
  // Split along Z with a door gap at the middle.
  // Wall spans z = -0.15 to z = 6.15 (center 3)
  // =================================================

  const lowerWallStartZ = -0.15;
  const lowerWallEndZ = 6.15;
  const lowerWallX = -1.6;

  const door3Width = 1.2;
  const door3CenterZ = (lowerWallStartZ + lowerWallEndZ) / 2; // 3.0 — middle
  const door3GapStart = door3CenterZ - door3Width / 2; // 2.4
  const door3GapEnd = door3CenterZ + door3Width / 2; // 3.6

  // -------------------------------------------------
  // SEGMENT BACK — lowerWallStartZ to door gap
  // -------------------------------------------------

  const lowerWallBackDepth = door3GapStart - lowerWallStartZ; // 2.55
  const lowerWallBackCenterZ = (lowerWallStartZ + door3GapStart) / 2; // 1.125

  const lowerVerticalWallBack = createWall(
    wallThickness,
    wallHeight,
    lowerWallBackDepth,
    lowerWallX,
    wallY,
    lowerWallBackCenterZ,
  );

  scene.add(lowerVerticalWallBack);

  // -------------------------------------------------
  // SEGMENT FRONT — door gap to lowerWallEndZ
  // -------------------------------------------------

  const lowerWallFrontDepth = lowerWallEndZ - door3GapEnd; // 2.55
  const lowerWallFrontCenterZ = (door3GapEnd + lowerWallEndZ) / 2; // 4.875

  const lowerVerticalWallFront = createWall(
    wallThickness,
    wallHeight,
    lowerWallFrontDepth,
    lowerWallX,
    wallY,
    lowerWallFrontCenterZ,
  );

  scene.add(lowerVerticalWallFront);

  // -------------------------------------------------
  // TOP PART ABOVE DOOR 4
  // -------------------------------------------------

  const door4TopWall = createWall(
    wallThickness,
    wallHeight - 2.5,
    door3Width,
    lowerWallX,
    3.25,
    door3CenterZ,
  );

  scene.add(door4TopWall);
  const room1Door =
    createRoom1Door(scene);

const room2Door =
    createRoom2Door(scene);

const room3Door =
    createRoom3Door(scene);
  createWindow1(scene);
  createWindow2(scene);
  createBackWindows(scene);

  return [
    room1Door,
    room2Door,
    room3Door
];
}
