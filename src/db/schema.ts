import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const dialogues = pgTable("dialogues", {
  id: serial("id").primaryKey(),
  sceneNumber: integer("scene_number").notNull(),
  sceneTitle: text("scene_title").notNull(),
  characterName: text("character_name").notNull(),
  lineOrder: integer("line_order").notNull(),
  sectionLabel: text("section_label").notNull(),
  emotionDirection: text("emotion_direction"),
  dialogueText: text("dialogue_text").notNull(),
  isAuditionSample: boolean("is_audition_sample").notNull().default(false),
});

export const talents = pgTable("talents", {
  id: uuid("id").defaultRandom().primaryKey(),
  displayName: text("display_name").notNull(),
  fullName: text("full_name").notNull(),
  phoneNumber: text("phone_number"),
  email: text("email"),
  gender: text("gender"),
  age: integer("age"),
  domicile: text("domicile"),
  contact: text("contact").notNull(),
  voiceNotes: text("voice_notes"),
  consentAgreed: boolean("consent_agreed").notNull().default(false),
  isVerified: boolean("is_verified").notNull().default(false),
  verifiedAt: timestamp("verified_at", { withTimezone: true }),
  allowedCharacters: text("allowed_characters"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const audioSubmissions = pgTable("audio_submissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  dialogueId: integer("dialogue_id")
    .notNull()
    .references(() => dialogues.id, { onDelete: "cascade" }),
  talentId: uuid("talent_id")
    .notNull()
    .references(() => talents.id, { onDelete: "cascade" }),
  talentDisplayName: text("talent_display_name").notNull(),
  audioUrl: text("audio_url").notNull(),
  fileSizeBytes: integer("file_size_bytes").notNull(),
  mimeType: text("mime_type").notNull(),
  durationSeconds: integer("duration_seconds"),
  status: text("status", { enum: ["audition", "selected", "rejected"] })
    .notNull()
    .default("audition"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type DialogueRow = typeof dialogues.$inferSelect;
export type NewDialogueRow = typeof dialogues.$inferInsert;

export type TalentRow = typeof talents.$inferSelect;
export type NewTalentRow = typeof talents.$inferInsert;

export type AudioSubmissionRow = typeof audioSubmissions.$inferSelect;
export type NewAudioSubmissionRow = typeof audioSubmissions.$inferInsert;
