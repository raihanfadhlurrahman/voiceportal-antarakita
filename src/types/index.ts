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
  talentId: string;
  talentDisplayName: string;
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
  submissionCount: number;
  createdAt: string;
}
