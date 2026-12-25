export type SubmissionStatus = "audition" | "selected" | "rejected";

export type CharacterName =
  | "Dito"
  | "Raka"
  | "Fajar"
  | "Mawar"
  | "Budi"
  | "Bu Rina"
  | "Narator";

export interface PublicSubmission {
  id: string;
  dialogueId: number;
  talentDisplayName: string;
  audioUrl: string;
  mimeType: string;
  durationSeconds: number | null;
  status: SubmissionStatus;
  createdAt: string;
}

export interface PublicDialogueWithSubmissions {
  id: number;
  sceneNumber: number;
  sceneTitle: string;
  characterName: string;
  lineOrder: number;
  sectionLabel: string;
  emotionDirection: string | null;
  dialogueText: string;
  isAuditionSample: boolean;
  submissions: PublicSubmission[];
}

export interface AdminSubmissionItem {
  id: string;
  dialogueId: number;
  sceneNumber: number;
  sceneTitle: string;
  characterName: string;
  lineOrder: number;
  dialogueText: string;
  isAuditionSample: boolean;
  talentId: string;
  talentDisplayName: string;
  talentIsVerified: boolean;
  audioUrl: string;
  fileSizeBytes: number;
  mimeType: string;
  durationSeconds: number | null;
  status: SubmissionStatus;
  createdAt: string;
}

export interface AdminTalentSubmissionPreview {
  id: string;
  dialogueId: number;
  sceneNumber: number;
  characterName: string;
  lineOrder: number;
  dialogueText: string;
  isAuditionSample: boolean;
  audioUrl: string;
  fileSizeBytes: number;
  mimeType: string;
  durationSeconds: number | null;
  status: SubmissionStatus;
  createdAt: string;
}

export interface AdminTalentItem {
  id: string;
  displayName: string;
  fullName: string;
  phoneNumber: string | null;
  email: string | null;
  gender: string | null;
  age: number | null;
  domicile: string | null;
  contact: string;
  voiceNotes: string | null;
  consentAgreed: boolean;
  isVerified: boolean;
  verifiedAt: string | null;
  allowedCharacters: CharacterName[] | null;
  submissionCount: number;
  totalAudioBytes: number;
  submissions: AdminTalentSubmissionPreview[];
  createdAt: string;
}

export interface DialogueProgressStat {
  key: string;
  label: string;
  totalLines: number;
  selectedLines: number;
  linesWithAnyAudio: number;
}

export interface TalentDialogueProgressEntry {
  status: SubmissionStatus;
  submissionCount: number;
  latestAudioUrl: string;
  latestCreatedAt: string;
}

export interface TalentCharacterProgressSummary {
  characterName: CharacterName;
  submittedLines: number;
  totalLines: number;
  selectedLines: number;
  rejectedLines: number;
  auditionSubmitted: number;
  auditionTotal: number;
}

export interface TalentProgressResponse {
  found: boolean;
  verified: boolean;
  displayName?: string;
  allowedCharacters: CharacterName[] | null;
  submissionsByDialogue: Record<number, TalentDialogueProgressEntry>;
  characterSummary: TalentCharacterProgressSummary[];
}

export interface AdminDialogueItem {
  id: number;
  sceneNumber: number;
  sceneTitle: string;
  characterName: string;
  lineOrder: number;
  sectionLabel: string;
  emotionDirection: string | null;
  dialogueText: string;
  isAuditionSample: boolean;
}
