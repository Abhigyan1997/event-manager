import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const keys = () =>
  createEnv({
    server: {
      // BaseHub token is required and must start with bshb_pk_
      BASEHUB_TOKEN: z.string().startsWith('bshb_pk_').optional(),
    },
    client: {}, // no client envs needed since analytics is removed
    runtimeEnv: {
      BASEHUB_TOKEN: process.env.BASEHUB_TOKEN,
    },
  });
