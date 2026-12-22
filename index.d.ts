export interface Opts { model?: string }
export function estimate(text: string, opts?: Opts): number;
export function fits(text: string, limit: number, opts?: Opts): boolean;
export function truncate(text: string, maxTokens: number, opts?: Opts & { ellipsis?: string; from?: 'start' | 'end' }): string;
export function chunk(text: string, maxTokens: number, opts?: Opts): string[];
export default estimate;
