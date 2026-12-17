import type { GlobePlace } from "../types/skill.types";

const GOLDEN_ANGLE = 2.39996;
const FULL_TURN = Math.PI * 2;
const STILL_LATITUDES = [0.62, 0.14, -0.34];
const STILL_WIDTH = 2;
const NEAR_REACH = 0.58;
const NEAR_LIFT = 0.14;
const FAR_REACH = 0.9;

export const GLOBE_TILT = 0.24;

const TILT_SIN = Math.sin(GLOBE_TILT);
const TILT_COS = Math.cos(GLOBE_TILT);

function getSpiralPlace(index: number, count: number, reach: number, lift: number, turn: number): GlobePlace {
  const height = lift + reach - (2 * reach * (index + 0.5)) / count;
  return { latitude: Math.asin(height), longitude: index * GOLDEN_ANGLE + turn };
}

export function getNearPlace(index: number, count: number): GlobePlace {
  return getSpiralPlace(index, count, NEAR_REACH, NEAR_LIFT, 0);
}

export function getStillPlace(index: number, count: number): GlobePlace {
  const rowSize = Math.ceil(count / STILL_LATITUDES.length);
  const row = Math.floor(index / rowSize);
  const logosInRow = Math.min(rowSize, count - row * rowSize);
  return {
    latitude: STILL_LATITUDES[row],
    longitude: ((index % rowSize) + 0.5 - logosInRow / 2) * (STILL_WIDTH / rowSize),
  };
}

export function getFarPlace(order: number, count: number): GlobePlace {
  return getSpiralPlace(order, count, FAR_REACH, 0, 0.7);
}

export function wrapAngle(angle: number) {
  return angle - FULL_TURN * Math.round(angle / FULL_TURN);
}

export function mixPlaces(from: GlobePlace, to: GlobePlace, amount: number): GlobePlace {
  return {
    latitude: from.latitude + (to.latitude - from.latitude) * amount,
    longitude: from.longitude + wrapAngle(to.longitude - from.longitude) * amount,
  };
}

export function projectPlace({ latitude, longitude }: GlobePlace) {
  const ring = Math.cos(latitude);
  const height = Math.sin(latitude);
  const front = ring * Math.cos(longitude);
  return {
    x: ring * Math.sin(longitude),
    y: front * TILT_SIN - height * TILT_COS,
    depth: height * TILT_SIN + front * TILT_COS,
  };
}

export function getSurfaceMatrix({ latitude, longitude }: GlobePlace, radius: number, scale: number) {
  const { x, y } = projectPlace({ latitude, longitude });
  const acrossX = Math.cos(longitude);
  const acrossY = -Math.sin(longitude) * TILT_SIN;
  const downX = Math.sin(latitude) * Math.sin(longitude);
  const downY = Math.cos(latitude) * TILT_COS + Math.sin(latitude) * Math.cos(longitude) * TILT_SIN;
  const values = [acrossX * scale, acrossY * scale, downX * scale, downY * scale, x * radius, y * radius];
  return `matrix(${values.map((value) => value.toFixed(4)).join(",")})`;
}
