type Point = [number, number, number]

interface Placement {
  position: Point
  rotation: Point
}

export const roomSize = { width: 11, depth: 10, wallHeight: 4.35, cutHeight: 0.42 }

export const deskMonitor = {
  bezelPosition: [0, 2.04, -0.06] as Point,
  bezelSize: [1.65, 1.05, 0.16] as Point,
  screenPosition: [0, 2.04, 0.04] as Point,
  screenSize: [1.43, 0.83] as [number, number],
}

export const deskChairPosition: Point = [0.1, 0, 1.2]

export const objectPositions = {
  golf: [-0.82, 3.18, 0.16],
  gaming: [0.63, 3.83, 0.23],
  cloud: [1.35, 1.37, -.43],
} satisfies Record<string, Point>

export const roomLayout = {
  windows: [[-2.45, 2.75, -4.84], [2.05, 2.75, -4.84]] satisfies Point[],
  entrance: { centerX: -3.1, width: 1.7 },
  wardrobe: { position: [-4.71, 0, -2.95], rotation: [0, Math.PI / 2, 0] },
  tv: { position: [-5.36, 0, 1.35], rotation: [0, Math.PI / 2, 0] },
  desk: { position: [4.73, 0, -1.55], rotation: [0, -Math.PI / 2, 0] },
  bed: { position: [2.2, 0, 3.72], rotation: [0, Math.PI, 0] },
  sofa: { position: [-0.4, 0, 1.35], rotation: [0, Math.PI / 2, 0] },
} satisfies { windows: Point[]; entrance: { centerX: number; width: number } } &
  Record<'wardrobe' | 'tv' | 'desk' | 'bed' | 'sofa', Placement>
