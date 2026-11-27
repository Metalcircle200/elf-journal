import {
  date,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/** @deprecated Migrated into `elves`; kept for one-time bootstrap reads */
export const profiles = pgTable("profiles", {
  userId: text("user_id").primaryKey(),
  elfName: text("elf_name").notNull().default("Your Elf"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const elves = pgTable("elves", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull(),
  name: text("name").notNull().default("Your Elf"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const placements = pgTable("placements", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull(),
  elfId: uuid("elf_id").notNull(),
  spottedOn: date("spotted_on").notNull(),
  title: text("title").notNull(),
  location: text("location"),
  notes: text("notes"),
  photoUrl: text("photo_url"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Elf = typeof elves.$inferSelect;
export type Placement = typeof placements.$inferSelect;
export type NewPlacement = typeof placements.$inferInsert;