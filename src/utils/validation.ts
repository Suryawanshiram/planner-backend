import type { Module } from "../types";

export const isNonEmptyString = (v: any): v is string => typeof v === 'string' && v.trim().length > 0;

export const validateModulePayload = (payload: Partial<Module>): boolean => {
  return payload?.title !== undefined && isNonEmptyString(payload.title);
};
