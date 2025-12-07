export interface Team {
  id: string;
  name: string;
  code: string; // ISO country code (e.g., 'ARG', 'BRA')
  flag?: string; // URL to flag image or emoji
  group?: string; // Group letter (A-L) for group stage
}

