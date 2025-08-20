import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    // Server-only env vars
    BASEHUB_TOKEN: z.string().optional(),
  },

  client: {
    // Client-exposed env vars MUST start with NEXT_PUBLIC_
    NEXT_PUBLIC_APP_URL: z.string().url(),
  },

  runtimeEnv: {
    BASEHUB_TOKEN: process.env.BASEHUB_TOKEN,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
});
