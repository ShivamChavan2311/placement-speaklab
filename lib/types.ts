export type Profile = {
  name: string;
  level: string;
  goal: string;
  language: string;
};
export type RecordKind =
  "attempt" | "speaking" | "bookmark" | "gd" | "assessment";
export type Entry = {
  kind: RecordKind;
  id: string;
  data: Record<string, unknown>;
  created: string;
};
export type Workspace = {
  id: string;
  email: string;
  profile: Profile | null;
  entries: Entry[];
  ai: boolean;
  week: number;
};
