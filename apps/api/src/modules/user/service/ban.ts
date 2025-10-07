import drizzleDb from '@metube/db';
import { IBanUserDto } from '@metube/dto';
import { user } from '../entities';
import { eq } from 'drizzle-orm';
import { addDays, format } from 'date-fns';

export const banUser = async (input: IBanUserDto) => {
  try {
    await drizzleDb
      .update(user)
      .set({
        banned: input.duration === 'permanent' ? true : null,
        banNote: input.note,
        banReason: input.rea,
        banExpires: input.duration === 'temporary' ? get7DaysAhead() : undefined,
      })
      .where(eq(user.id, input.id));
  } catch (error) {
    console.error(error);

    throw error;
  }
};

function get7DaysAhead(): string {
  const date = addDays(new Date(), 7);
  return format(date, 'yyyy-MM-dd');
}
