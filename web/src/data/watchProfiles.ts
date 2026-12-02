import type { WatchLayoutOption, WatchProfile } from '../types/route';

export type WatchSeries = 'Venu' | 'Vivoactive' | 'Forerunner' | 'Epix' | 'Fenix';

export const WATCH_SERIES_ORDER: WatchSeries[] = [
  'Venu',
  'Vivoactive',
  'Forerunner',
  'Epix',
  'Fenix',
];

function buildLayouts(screenSize: number): WatchLayoutOption[] {
  return [
    { label: `Full Screen (${screenSize}px)`, height: screenSize },
    { label: `Split Half (${Math.round(screenSize / 2)}px)`, height: Math.round(screenSize / 2) },
    { label: `Split 1/3 (${Math.round(screenSize / 3)}px)`, height: Math.round(screenSize / 3) },
  ];
}

function createRoundProfile(
  id: string,
  name: string,
  series: WatchSeries,
  screenSize: 218 | 260 | 360 | 390 | 416 | 454,
  displayType: 'AMOLED' | 'MIP',
): WatchProfile {
  return {
    id,
    name,
    series,
    status: 'active',
    screenSize,
    shape: 'round',
    displayType,
    maxPoints: 150,
    layouts: buildLayouts(screenSize),
  };
}

function createAmoledProfile(
  id: string,
  name: string,
  series: WatchSeries,
  screenSize: 360 | 390 | 416 | 454,
): WatchProfile {
  return createRoundProfile(id, name, series, screenSize, 'AMOLED');
}

function createMipProfile(
  id: string,
  name: string,
  series: WatchSeries,
  screenSize: 218 | 260,
): WatchProfile {
  return createRoundProfile(id, name, series, screenSize, 'MIP');
}

/**
 * All 29 round Garmin devices declared in manifest.xml, grouped by series.
 */
export const WATCH_PROFILES: WatchProfile[] = [
  // Venu (7)
  createAmoledProfile('venu2plus', 'Garmin Venu 2 Plus', 'Venu', 416),
  createAmoledProfile('venu2', 'Garmin Venu 2', 'Venu', 416),
  createAmoledProfile('venu2s', 'Garmin Venu 2S', 'Venu', 360),
  createAmoledProfile('venu3', 'Garmin Venu 3', 'Venu', 454),
  createAmoledProfile('venu3s', 'Garmin Venu 3S', 'Venu', 390),
  createAmoledProfile('venu441mm', 'Garmin Venu 4 (41mm)', 'Venu', 390),
  createAmoledProfile('venu445mm', 'Garmin Venu 4 (45mm)', 'Venu', 454),

  // Vivoactive (2)
  createAmoledProfile('vivoactive5', 'Garmin vívoactive 5', 'Vivoactive', 390),
  createAmoledProfile('vivoactive6', 'Garmin vívoactive 6', 'Vivoactive', 390),

  // Forerunner (13)
  createAmoledProfile('fr165', 'Forerunner 165', 'Forerunner', 390),
  createAmoledProfile('fr165m', 'Forerunner 165 Music', 'Forerunner', 390),
  createMipProfile('fr255', 'Forerunner 255', 'Forerunner', 260),
  createMipProfile('fr255m', 'Forerunner 255 Music', 'Forerunner', 260),
  createMipProfile('fr255s', 'Forerunner 255S', 'Forerunner', 218),
  createMipProfile('fr255sm', 'Forerunner 255S Music', 'Forerunner', 218),
  createAmoledProfile('fr265', 'Forerunner 265', 'Forerunner', 416),
  createAmoledProfile('fr265s', 'Forerunner 265S', 'Forerunner', 360),
  createAmoledProfile('fr57042mm', 'Forerunner 570 (42mm)', 'Forerunner', 390),
  createAmoledProfile('fr57047mm', 'Forerunner 570 (47mm)', 'Forerunner', 454),
  createMipProfile('fr955', 'Forerunner 955', 'Forerunner', 260),
  createAmoledProfile('fr965', 'Forerunner 965', 'Forerunner', 454),
  createAmoledProfile('fr970', 'Forerunner 970', 'Forerunner', 454),

  // Epix (4)
  createAmoledProfile('epix2', 'epix (Gen 2)', 'Epix', 416),
  createAmoledProfile('epix2pro42mm', 'epix Pro (Gen 2) 42mm', 'Epix', 390),
  createAmoledProfile('epix2pro47mm', 'epix Pro (Gen 2) 47mm', 'Epix', 416),
  createAmoledProfile('epix2pro51mm', 'epix Pro (Gen 2) 51mm', 'Epix', 454),

  // Fenix (3)
  createAmoledProfile('fenix843mm', 'fēnix 8 (43mm)', 'Fenix', 416),
  createAmoledProfile('fenix847mm', 'fēnix 8 (47mm)', 'Fenix', 454),
  createAmoledProfile('fenix8pro47mm', 'fēnix 8 Pro (47mm)', 'Fenix', 454),
];

export interface WatchProfileGroup {
  series: WatchSeries;
  profiles: WatchProfile[];
}

export const WATCH_PROFILE_GROUPS: WatchProfileGroup[] = WATCH_SERIES_ORDER.map((series) => ({
  series,
  profiles: WATCH_PROFILES.filter((p) => p.series === series),
}));

export const DEFAULT_WATCH_PROFILE: WatchProfile = WATCH_PROFILES[0];

export function getWatchProfileById(id: string): WatchProfile {
  return WATCH_PROFILES.find((p) => p.id === id) ?? DEFAULT_WATCH_PROFILE;
}
