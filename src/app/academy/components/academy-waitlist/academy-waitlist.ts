import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  PLATFORM_ID,
  signal,
  viewChild,
  afterNextRender,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { ContactService } from '../../../core/contact.service';
import { siteConfig } from '../../../core/site.config';
import { Button } from '../../../shared/button/button';
import { FormField } from '../../../shared/form-field/form-field';
import { RevealDirective } from '../../../shared/reveal.directive';
import { academyCopy } from '../../content/academy';
import { CourseCatalogue } from '../../data/course-catalogue';

type WaitlistStatus = 'idle' | 'sending' | 'success' | 'error';

const SIGNED_UP_STORAGE_KEY = 'plint-academy-waitlist-email';

@Component({
  selector: 'app-academy-waitlist',
  imports: [Button, FormField, ReactiveFormsModule, RevealDirective],
  templateUrl: './academy-waitlist.html',
  styleUrl: './academy-waitlist.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AcademyWaitlist {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly catalogue = inject(CourseCatalogue);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly startedAt = Date.now();

  protected readonly copy = academyCopy.waitlist;
  protected readonly siteConfig = siteConfig;
  protected readonly categories = this.catalogue.getCategories();
  protected readonly interests = signal<readonly string[]>([]);
  protected readonly status = signal<WaitlistStatus>('idle');
  protected readonly liveMessage = signal('');
  protected readonly cause = signal('');
  protected readonly isSending = computed(() => this.status() === 'sending');
  protected readonly showCause = !environment.production;
  protected readonly successPanel = viewChild<ElementRef<HTMLElement>>('successPanel');
  protected readonly mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    academyCopy.waitlist.errorSubject,
  )}`;

  protected readonly form = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: [''],
    phone: [''],
    botcheck: [''],
  });

  protected nameError(): string {
    const control = this.form.controls.name;
    return control.touched && control.invalid ? this.copy.errors.name : '';
  }

  protected emailError(): string {
    const control = this.form.controls.email;
    if (!control.touched || control.valid) {
      return '';
    }

    return control.hasError('required')
      ? this.copy.errors.emailRequired
      : this.copy.errors.emailInvalid;
  }

  protected isSelected(id: string): boolean {
    return this.interests().includes(id);
  }

  protected toggleInterest(id: string): void {
    const current = this.interests();
    this.interests.set(
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }

  protected async submit(): Promise<void> {
    if (this.isSending()) {
      return;
    }

    this.form.controls.name.markAsTouched();
    this.form.controls.email.markAsTouched();

    const invalidIds: string[] = [];
    if (this.form.controls.name.invalid) {
      invalidIds.push('waitlist-name');
    }
    if (this.form.controls.email.invalid) {
      invalidIds.push('waitlist-email');
    }
    if (invalidIds.length > 0) {
      this.focusFirst(invalidIds);
      return;
    }

    const values = this.form.getRawValue();
    const email = values.email.trim();

    if (this.hasSignedUp(email)) {
      this.status.set('success');
      this.liveMessage.set(this.copy.duplicateNotice);
      this.focusSuccess();
      return;
    }

    this.status.set('sending');
    this.liveMessage.set('');
    this.cause.set('');

    const selected = this.interests();
    const result = await this.contactService.submitWaitlist(
      {
        name: values.name.trim(),
        email,
        interests: this.categories
          .filter((category) => selected.includes(category.id))
          .map((category) => category.name),
        role: values.role,
        phone: values.phone.trim(),
        botcheck: values.botcheck,
      },
      Date.now() - this.startedAt,
    );

    if (result.success) {
      this.rememberSignup(email);
      this.status.set('success');
      this.focusSuccess();
      return;
    }

    this.cause.set(result.detail);
    this.status.set('error');
    this.liveMessage.set(`${this.copy.errorLead}${siteConfig.email}${this.copy.errorTail}`);
  }

  /** Reads the stored email. Storage can be blocked, so failures are ignored. */
  private hasSignedUp(email: string): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    try {
      return window.localStorage.getItem(SIGNED_UP_STORAGE_KEY) === email.toLowerCase();
    } catch {
      return false;
    }
  }

  private rememberSignup(email: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    try {
      window.localStorage.setItem(SIGNED_UP_STORAGE_KEY, email.toLowerCase());
    } catch {
      // Storage is unavailable; the form still works without the guard.
    }
  }

  private focusFirst(ids: readonly string[]): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    afterNextRender(
      () => {
        for (const id of ids) {
          const element = this.host.nativeElement.querySelector<HTMLElement>(`#${id}`);
          if (element) {
            element.focus();
            return;
          }
        }
      },
      { injector: this.injector },
    );
  }

  private focusSuccess(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    afterNextRender(() => this.successPanel()?.nativeElement.focus(), { injector: this.injector });
  }
}
