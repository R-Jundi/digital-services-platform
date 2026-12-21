import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { seedDatabase } from "./seed";

let dbInstance: Database.Database | null = null;

function resolveDbPath(): string {
  const configured = process.env.DATABASE_PATH || "./data/platform.db";
  const resolved = path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
  const dir = path.dirname(resolved);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return resolved;
}

function initSchema(db: Database.Database) {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL DEFAULT '',
      group_name TEXT NOT NULL DEFAULT 'general',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS labels (
      key TEXT PRIMARY KEY,
      category TEXT NOT NULL DEFAULT 'common',
      value_en TEXT NOT NULL DEFAULT '',
      value_ar TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL,
      title_en TEXT NOT NULL,
      title_ar TEXT NOT NULL,
      short_desc_en TEXT NOT NULL DEFAULT '',
      short_desc_ar TEXT NOT NULL DEFAULT '',
      full_desc_en TEXT NOT NULL DEFAULT '',
      full_desc_ar TEXT NOT NULL DEFAULT '',
      features_en TEXT NOT NULL DEFAULT '[]',
      features_ar TEXT NOT NULL DEFAULT '[]',
      price_usd REAL NOT NULL DEFAULT 0,
      price_jod REAL NOT NULL DEFAULT 0,
      billing_cycle TEXT NOT NULL DEFAULT 'one_time',
      delivery_days INTEGER NOT NULL DEFAULT 7,
      badge_en TEXT NOT NULL DEFAULT '',
      badge_ar TEXT NOT NULL DEFAULT '',
      is_featured INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      seo_title_en TEXT NOT NULL DEFAULT '',
      seo_title_ar TEXT NOT NULL DEFAULT '',
      seo_desc_en TEXT NOT NULL DEFAULT '',
      seo_desc_ar TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS portfolio_samples (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title_en TEXT NOT NULL,
      title_ar TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'website',
      client_industry_en TEXT NOT NULL DEFAULT '',
      client_industry_ar TEXT NOT NULL DEFAULT '',
      summary_en TEXT NOT NULL DEFAULT '',
      summary_ar TEXT NOT NULL DEFAULT '',
      highlights_en TEXT NOT NULL DEFAULT '[]',
      highlights_ar TEXT NOT NULL DEFAULT '[]',
      tech_stack TEXT NOT NULL DEFAULT '[]',
      demo_url TEXT NOT NULL DEFAULT '',
      preview_theme TEXT NOT NULL DEFAULT '{}',
      image_url TEXT NOT NULL DEFAULT '',
      is_featured INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS payment_methods (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name_en TEXT NOT NULL,
      name_ar TEXT NOT NULL,
      description_en TEXT NOT NULL DEFAULT '',
      description_ar TEXT NOT NULL DEFAULT '',
      instructions_en TEXT NOT NULL DEFAULT '',
      instructions_ar TEXT NOT NULL DEFAULT '',
      account_details TEXT NOT NULL DEFAULT '{}',
      is_enabled INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL UNIQUE,
      service_id INTEGER,
      service_title_snapshot TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'website',
      domain_name TEXT NOT NULL DEFAULT '',
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      customer_company TEXT NOT NULL DEFAULT '',
      project_notes TEXT NOT NULL DEFAULT '',
      locale TEXT NOT NULL DEFAULT 'en',
      currency TEXT NOT NULL DEFAULT 'USD',
      amount REAL NOT NULL DEFAULT 0,
      paid_amount REAL NOT NULL DEFAULT 0,
      payment_method_code TEXT NOT NULL,
      payment_status TEXT NOT NULL DEFAULT 'pending',
      order_status TEXT NOT NULL DEFAULT 'new',
      transaction_reference TEXT NOT NULL DEFAULT '',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS payment_transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      currency TEXT NOT NULL DEFAULT 'USD',
      payment_method_code TEXT NOT NULL,
      reference TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'confirmed',
      notes TEXT NOT NULL DEFAULT '',
      recorded_by TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      company TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'contact_form',
      service_interest TEXT NOT NULL DEFAULT '',
      budget_range TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL,
      transcript TEXT NOT NULL DEFAULT '',
      locale TEXT NOT NULL DEFAULT 'en',
      status TEXT NOT NULL DEFAULT 'new',
      follow_up_date TEXT NOT NULL DEFAULT '',
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Safe migrations for existing SQLite databases
  const cols = (
    db.prepare("PRAGMA table_info(contact_inquiries)").all() as Array<{ name: string }>
  ).map((c) => c.name);
  if (!cols.includes("company")) {
    db.exec("ALTER TABLE contact_inquiries ADD COLUMN company TEXT NOT NULL DEFAULT ''");
  }
  if (!cols.includes("source")) {
    db.exec("ALTER TABLE contact_inquiries ADD COLUMN source TEXT NOT NULL DEFAULT 'contact_form'");
  }
  if (!cols.includes("transcript")) {
    db.exec("ALTER TABLE contact_inquiries ADD COLUMN transcript TEXT NOT NULL DEFAULT ''");
  }
  if (!cols.includes("follow_up_date")) {
    db.exec("ALTER TABLE contact_inquiries ADD COLUMN follow_up_date TEXT NOT NULL DEFAULT ''");
  }

  const labelCols = (
    db.prepare("PRAGMA table_info(labels)").all() as Array<{ name: string }>
  ).map((c) => c.name);
  if (!labelCols.includes("display_lines")) {
    db.exec("ALTER TABLE labels ADD COLUMN display_lines TEXT NOT NULL DEFAULT 'auto'");
  }
}

export function getDb(): Database.Database {
  if (!dbInstance) {
    const dbPath = resolveDbPath();
    dbInstance = new Database(dbPath);
    initSchema(dbInstance);
    seedDatabase(dbInstance);
  }
  return dbInstance;
}
