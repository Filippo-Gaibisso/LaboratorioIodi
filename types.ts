
export interface ChemicalElement {
  symbol: string;
  name: string;
  atomicNumber: number;
}

export interface DiscoveredCompound {
  name:string;
  formula: string;
  description: string;
}

export interface GeminiSuccessResponse {
  success: true;
  compound: DiscoveredCompound;
}

export interface GeminiErrorResponse {
  success: false;
  message: string;
}

export type GeminiResponse = GeminiSuccessResponse | GeminiErrorResponse;

export type IodiResponseType = 'welcome' | 'loading' | 'success' | 'error' | 'info';

export interface IodiState {
    type: IodiResponseType;
    message: string;
    compound?: DiscoveredCompound;
}
