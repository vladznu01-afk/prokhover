import { sewingDefaults, stitching } from './model.ts';

export const predictions = { stitches: 4 };
export const defaults = sewingDefaults;
export const read = inputs => stitching(inputs).density;
