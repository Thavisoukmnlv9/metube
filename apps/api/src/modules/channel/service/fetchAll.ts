import { AnyColumn, eq, ilike, inArray, isNull, or } from 'drizzle-orm';

import { channels, channelStatus, channelVerified } from '../entities';
import { channelMembers } from '../../channel-member/entities';
import { IChannelAdminPaginationDto } from '@metube/dto';
import { getSuccessResponse } from '@metube/utils';
import { buildQueryPagination, countRowsWithJoins } from '@common';
import { user } from '../../user/entities';
import { categories } from '../../category/entities';
const columnMap: Record<string, AnyColumn> = {
  channelName: channels.channel,
  createdAt: channels.createdAt,
  subscriberCount: channels.subscriberCount,
  videoCount: channels.videoCount,
  strike: channels.strike,
  status: channelStatus.status,
  contentTypeId: channels.contentTypeId,
  owner: user.name,
  channelImage: channels.channelImage,
};
export const fetchAllChannels = async ({
  page,
  limit,
  search,
  sortOrder = 'asc',
  sortBy,
  status,
  strike,
  subscriber,
  contentType,
  createdAt,
}: IChannelAdminPaginationDto) => {
  try {
    let where = [
      isNull(channels.deletedAt),
      isNull(user.deletedAt),
      eq(channelMembers.type, 'OWNER'),
    ];
    if (status) {
      where.push(inArray(channelStatus.status, status));
    }

    if (search) {
      const searchFilter = or(
        ilike(channels.channel, `%${search}%`),
        ilike(user.name, `%${search}%`),
      );
      if (searchFilter) where.push(searchFilter);
    }
    const orderBy = [
      {
        column: columnMap[sortBy] ?? channels.createdAt,
        direction: sortOrder === 'desc' ? ('desc' as const) : ('asc' as const),
      },
    ];

    const query = buildQueryPagination({
      from: channels,
      select: {
        id: channels.id,
        channelImage: channels.channelImage,
        channelName: channels.channel,
        userId: user.id,
        owner: user.name,
        subscriberCount: channels.subscriberCount,
        videoCount: channels.videoCount,
        statusId: channelStatus.id,
        status: channelStatus.status,
        strike: channels.strike,
        createdAt: channels.createdAt,
        contentTypeId: channels.contentTypeId,
        contentTypeName: categories.name,
        verifiedId: channelVerified.id,
        verified: channelVerified.verified,
      },
      joins: [
        {
          table: channelMembers,
          on: eq(channelMembers.channelId, channels.id),
          type: 'inner',
        },
        {
          table: user,
          on: eq(channelMembers.userId, user.id),
          type: 'inner',
        },
        {
          table: categories,
          on: eq(categories.id, channels.contentTypeId),
          type: 'left',
        },
        {
          table: channelStatus,
          on: eq(channelStatus.channelId, channels.id),
          type: 'left',
        },
        {
          table: channelVerified,
          on: eq(channelVerified.id, channels.id),
          type: 'left',
        },
      ],
      where,
      orderBy,
      page,
      limit,
    });

    const count = await countRowsWithJoins({
      baseTable: channels,
      joins: [
        {
          table: channelMembers,
          on: eq(channelMembers.channelId, channels.id),
          type: 'inner',
        },
        {
          table: user,
          on: eq(channelMembers.userId, user.id),
          type: 'inner',
        },
      ],
      where,
    });

    const [total, data] = await Promise.all([count, query.execute()]);
    return {
      ...getSuccessResponse(page, limit, total),
      data,
    };
  } catch (error) {
    console.error('Error fetching channel by ID:', error);
    throw new Error('Failed to fetch channel');
  }
};
