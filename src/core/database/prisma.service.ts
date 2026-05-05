import 'dotenv/config';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';

declare global {
  var __cmsUnipiPgPool__: Pool | undefined;
}

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly pool: Pool;

  constructor() {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
      throw new Error(
        'DATABASE_URL is not set. Make sure the app loads your .env file.',
      );
    }

    const pool =
      globalThis.__cmsUnipiPgPool__ ??
      new Pool({
        connectionString,
      });

    if (process.env.NODE_ENV !== 'production') {
      globalThis.__cmsUnipiPgPool__ = pool;
    }

    const adapter = new PrismaPg(pool, {
      disposeExternalPool: false,
    });

    super({
      adapter,
    });

    this.pool = pool;
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();

    if (process.env.NODE_ENV === 'production') {
      await this.pool.end();
    }
  }
}
