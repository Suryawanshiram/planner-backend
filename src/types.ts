export type ID = string;
export type UserID = string;

export interface Module {
  id: ID;
  userId: UserID;
  title: string;
  description?: string;
  icon?: string;
  color?: string;
  order?: number;
  targetDate?: string;
  createdAt?: string;
  updatedAt?: string;
  totalSubmodules?: number;
  completedSubmodules?: number;
  lastStudied?: string;
  nextRevision?: string;
}

export interface Submodule {
  id: ID;
  moduleId: ID;
  title: string;
  description?: string;
  status: 'not_started' | 'in_progress' | 'completed';
  lastStudied?: string;
  revisionCount?: number;
  nextRevision?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
  completedAt?: string;
}

export interface Note {
  id: ID;
  submoduleId: ID;
  content: string;
  version?: number;
  createdAt?: string;
  updatedAt?: string;
  isImportant?: boolean;
}

export interface User {
  id: ID;
  email: string;
  passwordHash: string;
  createdAt?: string;
  updatedAt?: string;
}
