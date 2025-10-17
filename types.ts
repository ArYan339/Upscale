
export type EnhancementOption = 'hq' | '2k' | '4k' | '8k';

export interface EnhancementOptionDetails {
  id: EnhancementOption;
  label: string;
  description: string;
}

export interface OriginalImage {
  file: File;
  dataUrl: string;
}
