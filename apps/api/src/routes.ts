import { router } from './config/trpc';
import { categoryTrpc } from './modules/category/routes/trpc';
import { userTrpc } from './modules/user/routes/trpc';
import { videoTrpc } from './modules/video/routes/trpc';
import { accountTrpc } from './modules/account/routes/trpc';
import { roleTrpc } from './modules/role/routers/trpc';
import { channelTrpc } from './modules/channel/routes/trpc';
import { channelMemberTrpc } from './modules/channel-member/routes/trpc';
import { profileTrpc } from './modules/profile/routes/trpc';
import { subscriptionTrpc } from './modules/subscriptions/routes/trpc';
import { staffTrpc } from './modules/staff/routes/trpc';
import { commentTrpc } from './modules/comment/routes/trpc';
import { auth } from './lib/auth';
import { hashtagTrpc } from './modules/hashtag/routes/trpc';
import { settingTrpc } from './modules/settings/routes/trpc';
import { searchTrpc } from './modules/search-keyword/routes/trpc';

export const appRouter = router({
  staff: staffTrpc,
  user: userTrpc,
  category: categoryTrpc,
  video: videoTrpc,
  account: accountTrpc,
  role: roleTrpc,
  channel: channelTrpc,
  channelAccount: channelMemberTrpc,
  profile: profileTrpc,
  subscription: subscriptionTrpc,
  comment: commentTrpc,
  hashtag: hashtagTrpc,
  setting: settingTrpc,
  search: searchTrpc,
});

export { auth };

export type AppRouter = typeof appRouter;
