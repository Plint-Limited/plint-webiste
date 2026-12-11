import { Injectable, signal } from '@angular/core';

export interface PageMetadata {
  readonly title: string;
  readonly description: string;
  readonly path: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  readonly current = signal<PageMetadata | null>(null);
}
