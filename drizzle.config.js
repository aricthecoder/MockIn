import * as dotenv from 'dotenv';
dotenv.config({ path: '.env' });

const DB_PATH = process.env.DRIZZLE_DB_URL || process.env.NEXT_PUBLIC_DRIZZLE_DB_URL;

if (!DB_PATH) {
  console.warn("drizzle.config.js: Database connection string not found in env variables.");
}

/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./server/db/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
      url: DB_PATH,
    },
};
