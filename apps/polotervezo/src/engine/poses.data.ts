/**
 * Reference poses, taken from real motion capture. Written by tools/build_poses.mjs: do not edit.
 *
 * The recordings come from the CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu). The
 * database was created with funding from NSF EIA-0196217. They were read from the npm package
 * ara3d 0.34.0, which carries them cleaned and in this frame: +Y up, +Z forward, +X the figure's left.
 *
 * Each pose holds one turn per bone of the recording's skeleton (a quaternion, x y z w): the bone's
 * turn in the world, counted from the recording's rest pose. In that rest pose the limbs point along
 * REF_DIR and every other bone stands as our own figure does at rest.
 */
export const REF_BONES = ['Hips', 'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'RightUpLeg', 'RightLeg', 'RightFoot', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand'] as const;
export type RefBone = (typeof REF_BONES)[number];

export const REF_DIR: Partial<Record<RefBone, [number, number, number]>> = {
  LeftUpLeg: [0.34202, -0.93969, 0],
  LeftLeg: [0.34202, -0.93969, 0],
  RightUpLeg: [-0.34202, -0.93969, 0],
  RightLeg: [-0.34202, -0.93969, 0],
  LeftArm: [1, 0, 0],
  LeftForeArm: [1, 0, 0],
  LeftHand: [1, 0, 0],
  RightArm: [-1, 0, 0],
  RightForeArm: [-1, 0, 0],
  RightHand: [-1, 0, 0],
};

export const REF = {
  // take "turn_left_45", frame 0 of 115, left and right averaged
  stand: [0.0294, 0, 0, 0.9996, 0.0012, -0.0147, -0.1641, 0.9863, 0.1338, 0.0001, -0.16, 0.978, 0.0009, 0.0525, -0.0254, 0.9983, 0.0012, 0.0147, 0.1641, 0.9863, 0.1338, -0.0001, 0.16, 0.978, 0.0009, -0.0525, 0.0254, 0.9983, 0.0842, 0, 0, 0.9964, 0.0746, 0, 0, 0.9972, 0.034, 0, 0, 0.9994, 0.0383, 0, 0, 0.9993, 0.0412, 0, 0, 0.9992, 0.034, 0.0012, -0.0349, 0.9988, 0.1495, -0.0495, -0.6537, 0.7402, -0.0275, -0.225, -0.6173, 0.7534, 0.0123, -0.2574, -0.6045, 0.7537, 0.034, -0.0012, 0.0349, 0.9988, 0.1495, 0.0495, 0.6537, 0.7402, -0.0275, 0.225, 0.6173, 0.7534, 0.0123, 0.2574, 0.6045, 0.7537],
  // take "walk", frame 62 of 65
  walk: [0.0616, 0.0602, 0.0402, 0.9955, 0.1338, 0.1006, -0.1754, 0.9702, 0.1372, 0.1009, -0.1756, 0.9696, 0.0504, 0.1042, 0.0012, 0.9933, -0.2743, 0.1431, 0.1382, 0.9409, -0.0391, 0.1083, 0.119, 0.9862, -0.2094, -0.0311, -0.0497, 0.9761, 0.0068, 0.0326, -0.0214, 0.9992, -0.0058, -0.0072, -0.0132, 0.9999, 0.0151, -0.0267, 0.0277, 0.9991, 0.0073, -0.026, 0.0328, 0.9991, 0.002, -0.0255, 0.0362, 0.999, 0.0161, -0.0262, -0.0072, 0.9995, 0.2017, -0.4297, -0.4494, 0.7568, 0.0184, -0.6268, -0.4246, 0.653, -0.0374, -0.5886, -0.4773, 0.6514, 0.0142, -0.0272, 0.0626, 0.9976, 0.3525, 0.1181, 0.6114, 0.6986, 0.164, 0.3075, 0.6239, 0.6995, 0.0431, 0.1975, 0.6652, 0.7188],
  // take "sit_idle", frame 0 of 98, left and right averaged
  sit: [-0.1393, 0, 0, 0.9903, -0.7197, 0.0024, -0.0619, 0.6915, 0.0933, 0.1047, -0.1962, 0.9705, -0.0139, 0.0635, -0.04, 0.9971, -0.7197, -0.0024, 0.0619, 0.6915, 0.0933, -0.1047, 0.1962, 0.9705, -0.0139, -0.0635, 0.04, 0.9971, -0.0074, 0, 0, 1, 0.057, 0, 0, 0.9984, 0.0513, 0, 0, 0.9987, 0.0871, 0, 0, 0.9962, 0.1113, 0, 0, 0.9938, 0.0512, 0.0018, -0.0349, 0.9981, 0.3394, -0.0003, -0.5154, 0.7869, -0.157, -0.6183, -0.2981, 0.7101, -0.1128, -0.6355, -0.2563, 0.7195, 0.0512, -0.0018, 0.0349, 0.9981, 0.3394, 0.0003, 0.5154, 0.7869, -0.157, 0.6183, 0.2981, 0.7101, -0.1128, 0.6355, 0.2563, 0.7195],
} satisfies Record<string, number[]>;
