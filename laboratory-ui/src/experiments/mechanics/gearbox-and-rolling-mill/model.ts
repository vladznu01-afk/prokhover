export const rollingDefaults = { driveTeeth: 20, drivenTeeth: 40, thickness: 4 };

export const initialStrip = { thickness: 8, length: 10 };

export function rollingMill({ driveTeeth, drivenTeeth, thickness }: typeof rollingDefaults) {
  const turns = driveTeeth / drivenTeeth;
  const lengthRatio = initialStrip.thickness / thickness;
  return { turns, torqueRatio: 1 / turns, lengthRatio, finalLength: initialStrip.length * lengthRatio };
}

// Viewed from the shaft ends, SVG positive rotation is clockwise.
// The upper roll pulls right at its bottom edge, the lower at its top edge.
export function millMotion(settings: typeof rollingDefaults, inputTurns: number) {
  const { turns, lengthRatio } = rollingMill(settings);
  const outputTurns = inputTurns * turns;
  const exitTravel = outputTurns * 2 * Math.PI * 56;
  return {
    inputAngle: inputTurns * 360, upperAngle: -outputTurns * 360, lowerAngle: outputTurns * 360,
    exitTravel, entryTravel: exitTravel / lengthRatio,
  };
}
