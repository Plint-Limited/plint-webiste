export interface WorkItem {
  readonly name: string;
  readonly summary: string;
  readonly href: string;
}

/** No client work is published until PLINT supplies and approves it. */
export const workItems: readonly WorkItem[] = [];
