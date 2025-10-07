import drizzleDb from '@metube/db';
import { IGetChannelCombobox } from '@metube/dto';
import { channels } from '../../channel/entities';
import { ilike } from 'drizzle-orm';

export async function getChannelsCombobox(
  input: IGetChannelCombobox,
): Promise<Array<{ value: string; label: string }>> {
  const query = drizzleDb
    .select({ value: channels.id, label: channels.channelName })
    .from(channels)
    .where(input.search ? ilike(channels.channelName, `%${input.search}%`) : undefined);

  if (input.offset) query.offset(input.offset);

  if (input.limit) query.limit(input.limit);

  return await query;
}
