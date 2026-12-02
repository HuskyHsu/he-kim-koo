import { describe, expect, it } from 'vitest';
import {
  DEFAULT_WATCH_PROFILE,
  WATCH_PROFILE_GROUPS,
  WATCH_PROFILES,
  getWatchProfileById,
} from './watchProfiles';

const EXPECTED_MANIFEST_IDS = [
  'venu2',
  'venu2plus',
  'venu2s',
  'venu3',
  'venu3s',
  'venu441mm',
  'venu445mm',
  'vivoactive5',
  'vivoactive6',
  'fr165',
  'fr165m',
  'fr255',
  'fr255m',
  'fr255s',
  'fr255sm',
  'fr265',
  'fr265s',
  'fr57042mm',
  'fr57047mm',
  'fr955',
  'fr965',
  'fr970',
  'epix2',
  'epix2pro42mm',
  'epix2pro47mm',
  'epix2pro51mm',
  'fenix843mm',
  'fenix847mm',
  'fenix8pro47mm',
];

describe('watchProfiles', () => {
  it('matches all 29 round Garmin devices declared in manifest.xml', () => {
    const profileIds = WATCH_PROFILES.map((p) => p.id);
    expect(profileIds).toHaveLength(29);
    expect(new Set(profileIds).size).toBe(29);
    expect(new Set(profileIds)).toEqual(new Set(EXPECTED_MANIFEST_IDS));
  });

  it('groups all 29 profiles by series without missing or duplicating any model', () => {
    const groupedIds = WATCH_PROFILE_GROUPS.flatMap((g) => g.profiles.map((p) => p.id));
    expect(WATCH_PROFILE_GROUPS.map((g) => g.series)).toEqual([
      'Venu',
      'Vivoactive',
      'Forerunner',
      'Epix',
      'Fenix',
    ]);
    expect(groupedIds).toHaveLength(WATCH_PROFILES.length);
    expect(new Set(groupedIds)).toEqual(new Set(WATCH_PROFILES.map((p) => p.id)));
  });

  it('builds valid round AMOLED/MIP layouts and falls back to DEFAULT_WATCH_PROFILE', () => {
    for (const profile of WATCH_PROFILES) {
      expect(['AMOLED', 'MIP']).toContain(profile.displayType);
      expect(profile.shape).toBe('round');
      expect(profile.layouts[0].height).toBe(profile.screenSize);
    }
    expect(getWatchProfileById('unknown-device')).toEqual(DEFAULT_WATCH_PROFILE);
    expect(getWatchProfileById('fr970').screenSize).toBe(454);
    expect(getWatchProfileById('fr955').screenSize).toBe(260);
    expect(getWatchProfileById('fr955').displayType).toBe('MIP');
    expect(getWatchProfileById('fr255s').screenSize).toBe(218);
    expect(getWatchProfileById('fr255s').displayType).toBe('MIP');
  });
});
