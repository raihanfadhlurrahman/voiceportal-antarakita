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
  contact: string;
  voiceNotes: string | null;
  consentAgreed: boolean;
  submissionCount: number;
  createdAt: string;
}
