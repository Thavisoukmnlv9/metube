import { describe, it, expect } from 'bun:test';

import { randomUUIDv7 } from 'bun';
import { createUserProfile } from '../service/createUserProfile';
import { updateUserProfile } from '../service/updateUserProfile';

describe('createUserProfile', () => {
  let testEmail: string;
  let id: string;
  it('should create user, account, and profile successfully', async () => {
    testEmail = `test_${randomUUIDv7()}@example.com`;

    const input = {
      name: 'John Doe',
      email: testEmail,
      username: randomUUIDv7(),
      image: null,
      banned: false,
      banReason: '',
      banExpires: '',
      phoneNumber: '1234567890',
      phoneNumberVerified: false,
      dob: new Date('1990-01-01').toISOString(),
      userId: randomUUIDv7(),
      profileImage: 'https://example.com/profile.jpg',
      bio: 'Hello, I am John Doe.',
      password: 'StrongP@ssw0rd!',
    };

    const result = await createUserProfile(input);
    id = result.id;
    expect(result).toBeDefined();
    expect(result.email).toBe(testEmail);
    expect(result.role).toBe('admin');
    expect(result.emailVerified).toBe(true);
  });

  it('should update user and profile successfully', async () => {
    const newEmail = `test_${randomUUIDv7()}@example.com`;
    const randomPhone = `555${Math.floor(100000 + Math.random() * 900000)}`; // 555 + 6 หลักสุ่ม
    const updateData = {
      name: 'Updated Name',
      email: newEmail,
      image: 'https://example.com/new-image.jpg',
      bio: 'Updated bio',
      phoneNumber: randomPhone,
      phoneNumberVerified: true,
    };

    const result = await updateUserProfile(id, updateData);

    expect(result).toBeDefined();
    expect(result.user.name).toBe(updateData.name);
    expect(result.user.email).toBe(newEmail);
    expect(result.profile.bio).toBe(updateData.bio);
  });
});
