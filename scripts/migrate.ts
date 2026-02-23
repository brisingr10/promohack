/**
 * Migration script: SQL 스키마를 Supabase에 실행
 * 실행: npx tsx scripts/migrate.ts
 */

import postgres from "postgres";
import { readFileSync } from "fs";
import { resolve } from "path";

const DATABASE_URL = `postgresql://postgres.ztnxggxmvweegneesnrl:Aj0lRsQkF5z8MeKb@aws-1-ap-southeast-1.pooler.supabase.com:6543/postgres`;

async function migrate() {
  const sql = postgres(DATABASE_URL, { ssl: "require" });

  console.log("Connecting to Supabase...");

  // SQL 파일 읽기
  const migrationSql = readFileSync(
    resolve(process.cwd(), "supabase/migrations/001_initial_schema.sql"),
    "utf-8"
  );

  console.log("Running migration...");

  try {
    await sql.unsafe(migrationSql);
    console.log("✓ Migration completed successfully!");
  } catch (err: unknown) {
    const error = err as Error;
    console.error("Migration error:", error.message);
    // 이미 존재하는 타입/테이블이면 무시
    if (error.message.includes("already exists")) {
      console.log("(Some objects already exist — this is OK)");
    } else {
      throw err;
    }
  }

  await sql.end();
}

migrate().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
