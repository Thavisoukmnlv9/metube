import { SQL } from 'bun';
import { drizzle } from 'drizzle-orm/bun-sql';
import { env } from '../config/env';
import * as user from '../modules/user/entities';
import * as auth from '../modules/auth/entities';

import * as roles from '../modules/role/entities';
import * as channels from '../modules/channel/entities';
import * as subscription from '../modules/subscriptions/entities';
import * as profiles from '../modules/profile/entities';

import * as category from '../modules/category/entities';
import * as hashtags from '../modules/hashtag/entities';
import * as accounts from '../modules/account/entities';
import * as channelMembers from '../modules/channel-member/entities';
import * as comment from '../modules/comment/entities';
import * as videos from '../modules/video/entities';

import * as settings from '../modules/settings/entities';

const client = new SQL(env.DATABASE_URL);

export default drizzle({
  client,
  schema: {
    ...user,
    ...auth,
    ...roles,
    ...channels,
    ...profiles,
    ...category,
    ...hashtags,
    ...subscription,
    ...accounts,
    ...channelMembers,
    ...comment,
    ...settings,
    ...videos,
  },
});
