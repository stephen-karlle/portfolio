const LAYER_GAP = 44;
const OPEN_ABOVE = 88;
const OPEN_BELOW = 34;

export function getLayerOffset(index: number, selectedIndex: number, layerCount: number) {
  const restingOffset = (index - (layerCount - 1) / 2) * LAYER_GAP;
  if (index < selectedIndex) return restingOffset - OPEN_ABOVE;
  if (index > selectedIndex) return restingOffset + OPEN_BELOW;
  return restingOffset;
}
