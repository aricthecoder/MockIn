import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import dotenv from 'dotenv';
import * as schema from "./schema.js"

dotenv.config();

const dbUrl = process.env.DRIZZLE_DB_URL || process.env.NEXT_PUBLIC_DRIZZLE_DB_URL;
if (!dbUrl) {
  console.error("Database connection URL is missing. Set DRIZZLE_DB_URL environment variable.");
}

const sql = neon(dbUrl);
export const db = drizzle(sql, { schema });
