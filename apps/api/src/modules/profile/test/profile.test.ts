import { describe, it, expect, beforeAll, afterAll } from 'bun:test';

import { ICreateProfileDto } from '@metube/dto';
import {
  createProfile,
  deleteProfile,
  getAllProfiles,
  getOneProfile,
  updateProfile,
} from '../service';

describe('Profile Service', () => {
  let profileId: string;

  const testProfile: ICreateProfileDto = {
    userId: '01969f98-790f-7000-8318-758f95ea1469', // Make sure this user exists in test DB
    displayName: 'Test User',
    gender: 'OTHER',
    dob: new Date('2000-01-01').toISOString(),
    country: 'Testland',
    bio: 'Hello, I am a test profile.',
    profileImage: 'test.png',
    links: ['https://example.com'],
  };

  it('creates a new profile', async () => {
    const profile = await createProfile(testProfile);
    profileId = profile.id;
    expect(profile).toBeDefined();
    expect(profile.userId).toBe(testProfile.userId);
  });

  it('fetches the created profile', async () => {
    const profile = await getOneProfile(profileId);
    expect(profile.id).toBe(profileId);
    expect(profile.displayName).toBe('Test User');
  });

  it('updates the profile', async () => {
    const updated = await updateProfile(profileId, { displayName: 'Updated User' });
    expect(updated.displayName).toBe('Updated User');
  });

  it('gets all profiles', async () => {
    const profiles = await getAllProfiles();
    expect(Array.isArray(profiles)).toBe(true);
    expect(profiles.some((p) => p.id === profileId)).toBe(true);
  });

  it('soft-deletes the profile', async () => {
    const deleted = await deleteProfile(profileId);
    expect(deleted.deletedAt).toBeDefined();

    const profiles = await getAllProfiles();
    expect(profiles.some((p) => p.id === profileId)).toBe(false);
  });
});
