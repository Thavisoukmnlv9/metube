import { createAuthClient } from "better-auth/react";
import {
  adminClient,
  customSessionClient,
  emailOTPClient,
  phoneNumberClient,
  usernameClient,
} from "better-auth/client/plugins";
import env from "./env";
import type { auth } from "@metube/api";

export const authClient = createAuthClient({
  baseURL: env.BASE_URL + "/auth",
  fetchOptions: {
    credentials: "include",
  },
  plugins: [
    adminClient(),
    usernameClient(),
    phoneNumberClient(),
    emailOTPClient(),
    customSessionClient<typeof auth>(),
  ],
});
