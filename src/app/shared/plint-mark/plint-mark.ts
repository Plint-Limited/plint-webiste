import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { slabFaces, type SlabFaces } from '../slab-geometry';

export type { SlabFaces } from '../slab-geometry';

export interface MarkTier extends SlabFaces {
  readonly gold: boolean;
}

const MARK_CENTER_X = 32;
const MARK_CENTER_Y = 35;
const MARK_HEIGHT = 6;
const MARK_STEP = 10;
const TIER_HALF_SIZES = [17, 12, 7] as const;
const GOLD_TIER_INDEX = 1;

const markTiers: readonly MarkTier[] = TIER_HALF_SIZES.map((halfSize, index) => ({
  gold: index === GOLD_TIER_INDEX,
  ...slabFaces(MARK_CENTER_X, MARK_CENTER_Y, halfSize, index * MARK_STEP, MARK_HEIGHT),
}));

@Component({
  selector: 'app-plint-mark',
  imports: [RouterLink],
  templateUrl: './plint-mark.html',
  styleUrl: './plint-mark.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlintMark {
  protected readonly tiers = markTiers;
}
