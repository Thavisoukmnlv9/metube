import drizzleDb from '../../../lib/drizzleDb';
import { IProfile, profiles } from '../entities';
import { ensureExists } from '../../../common/ensure-data';
import { user as users } from '../../user/entities';
import { and, eq, isNull } from 'drizzle-orm';
import { ICreateProfileDto, IUpdateProfileDto } from '@metube/dto';

export const createProfile = async (data: ICreateProfileDto): Promise<IProfile> => {
  try {
    await ensureExists({ table: users, column: users.id, value: data.userId });
    const [profile] = await drizzleDb.insert(profiles).values(data).returning();
    return profile;
  } catch (error) {
    console.error('Error creating profile:', error);
    throw error;
  }
};

export const updateProfile = async (
  id: string,
  data: Partial<IUpdateProfileDto>,
): Promise<IProfile> => {
  try {
    const [profile] = await drizzleDb
      .update(profiles)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(profiles.id, id))
      .returning();

    if (!profile)
      throw new Error(
        JSON.stringify({
          code: 'NOT_FOUND',
          message: `Profile not found`,
        }),
      );

    return profile;
  } catch (error) {
    console.error('Error updating profile:', error);
    throw error;
  }
};

export const deleteProfile = async (id: string): Promise<IProfile> => {
  try {
    const [profile] = await drizzleDb
      .update(profiles)
      .set({ deletedAt: new Date() })
      .where(eq(profiles.id, id))
      .returning();

    if (!profile)
      throw new Error(
        JSON.stringify({
          code: 'NOT_FOUND',
          message: `Profile not found`,
        }),
      );

    return profile;
  } catch (error) {
    console.error('Error deleting profile:', error);
    throw error;
  }
};

export const getOneProfile = async (id: string): Promise<IProfile> => {
  try {
    const profile = await drizzleDb.query.profiles.findFirst({
      where: and(isNull(profiles.deletedAt), eq(profiles.id, id)),
    });

    if (!profile)
      throw new Error(
        JSON.stringify({
          code: 'NOT_FOUND',
          message: `Profile not found`,
        }),
      );

    return profile;
  } catch (error) {
    console.error('Error retrieving profile:', error);
    throw error;
  }
};

export const getAllProfiles = async (): Promise<IProfile[]> => {
  try {
    const profileList = await drizzleDb.query.profiles.findMany({
      where: isNull(profiles.deletedAt),
    });
    return profileList;
  } catch (error) {
    console.error('Error fetching all profiles:', error);
    throw error;
  }
};
