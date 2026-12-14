// Preserve Farmer module IDs because other presentations link directly to them.
export const FARMER_MODULE_ORDER = [1, 2, 3, 4, 5, 6, 21, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22, 23];
export const HUNTER_MODULE_ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const nextFarmerModule = (current: number) => {
  const index = FARMER_MODULE_ORDER.indexOf(current);
  return index < 0 ? current : FARMER_MODULE_ORDER[index + 1] ?? current;
};