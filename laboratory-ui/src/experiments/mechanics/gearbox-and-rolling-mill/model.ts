export const rollingDefaults = { driveTeeth: 20, drivenTeeth: 40, thickness: 4 };

export function rollingMill({ driveTeeth, drivenTeeth, thickness }: typeof rollingDefaults) {
  const turns = driveTeeth / drivenTeeth;
  return { turns, torqueRatio: 1 / turns, lengthRatio: 8 / thickness };
}
