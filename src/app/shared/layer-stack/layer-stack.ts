import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  model,
  output,
  viewChildren,
} from '@angular/core';
import type { Layer, LayerId } from '../../content/layers';
import { slabFaces, type SlabFaces } from '../slab-geometry';

const CENTER_X = 210;
const CENTER_Y = 440;
const STEP = 58;
const HEIGHT = 24;
const LABEL_X = 484;
const LEADER_END_X = 468;
const DESKTOP_VIEW_BOX = '0 185 700 380';
const COMPACT_VIEW_BOX = '10 185 400 380';

let gradientCounter = 0;

interface LayerVisual extends Layer {
  readonly faces: SlabFaces;
  readonly leaderStartX: number;
  readonly leaderY: number;
  readonly labelX: number;
  readonly labelY: number;
  readonly parallaxFactor: number;
}

/**
 * The isometric stack: slab polygons, labels, selection and the three nested
 * transform groups (entrance, pointer parallax, tier) from the prototype.
 * Data comes from `content/layers.ts` so other sections render the same stack.
 */
@Component({
  selector: 'app-layer-stack',
  templateUrl: './layer-stack.html',
  styleUrl: './layer-stack.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.layer-stack--compact]': 'compact()',
    '[class.layer-stack--static]': '!interactive()',
  },
})
export class LayerStack {
  readonly layers = input.required<readonly Layer[]>();
  readonly label = input.required<string>();
  readonly activeIndex = model<number | null>(null);
  /** Several highlighted layers for a static stack. Takes priority over activeIndex. */
  readonly highlighted = input<readonly LayerId[] | null>(null);
  readonly interactive = input(true);
  readonly compact = input(false);
  /** Pointer position, -1 to 1. The hero throttles it with requestAnimationFrame. */
  readonly pointerOffset = input(0);

  readonly interactionStart = output<void>();
  readonly interactionEnd = output<void>();

  private readonly tierElements = viewChildren<ElementRef<SVGGElement>>('tier');
  protected readonly gradientId = `layer-gold-${gradientCounter++}`;
  protected readonly leaderEndX = LEADER_END_X;

  protected readonly viewBox = computed(() =>
    this.compact() ? COMPACT_VIEW_BOX : DESKTOP_VIEW_BOX,
  );

  protected readonly aspectRatio = computed(() => (this.compact() ? '400 / 380' : '700 / 380'));

  protected readonly visuals = computed<readonly LayerVisual[]>(() =>
    this.layers().map((layer, index) => {
      const baseZ = index * STEP;
      const leaderY = CENTER_Y - baseZ - HEIGHT / 2;

      return {
        ...layer,
        faces: slabFaces(CENTER_X, CENTER_Y, layer.halfSize, baseZ, HEIGHT),
        leaderStartX: CENTER_X + Math.sqrt(3) * layer.halfSize + 14,
        leaderY,
        labelX: LABEL_X,
        labelY: leaderY + 6,
        parallaxFactor: (index + 1) * 2.4,
      };
    }),
  );

  protected readonly goldFill = computed(() => `url(#${this.gradientId})`);

  protected readonly hasActive = computed(() => {
    const highlighted = this.highlighted();

    return highlighted ? highlighted.length > 0 : this.activeIndex() !== null;
  });

  protected isActive(index: number, layer: LayerVisual): boolean {
    const highlighted = this.highlighted();

    return highlighted ? highlighted.includes(layer.id) : this.activeIndex() === index;
  }

  protected onPointerEnter(index: number): void {
    if (!this.interactive()) {
      return;
    }

    this.activeIndex.set(index);
    this.interactionStart.emit();
  }

  protected onPointerLeave(): void {
    if (this.interactive()) {
      this.interactionEnd.emit();
    }
  }

  protected onFocus(index: number): void {
    if (!this.interactive()) {
      return;
    }

    this.activeIndex.set(index);
    this.interactionStart.emit();
  }

  protected onBlur(): void {
    if (this.interactive()) {
      this.interactionEnd.emit();
    }
  }

  protected onClick(index: number): void {
    if (!this.interactive()) {
      return;
    }

    this.activeIndex.set(index);
    this.interactionStart.emit();
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    if (!this.interactive()) {
      return;
    }

    const count = this.layers().length;
    let next: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      next = (index + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      next = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = count - 1;
    }

    if (next === null) {
      return;
    }

    event.preventDefault();
    this.tierElements()[next]?.nativeElement.focus();
  }
}
