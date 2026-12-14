import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { contactConfig, contactCopy } from '../../content/contact.config';
import { contactActions, pageCopy } from '../../content/copy';
import { ContactEnquiry, ContactService } from '../../core/contact.service';
import { siteConfig } from '../../core/site.config';
import { Button } from '../../shared/button/button';
import { FormField } from '../../shared/form-field/form-field';

type ContactStatus = 'idle' | 'sending' | 'success' | 'error';

interface ContactChannel {
  readonly id: 'whatsapp' | 'phone' | 'email';
  readonly label: string;
  readonly value: string;
  readonly action: string;
  readonly href: string;
  readonly ariaLabel: string;
  readonly external: boolean;
}

@Component({
  selector: 'app-contact',
  imports: [Button, FormField, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly startedAt = Date.now();

  protected readonly page = pageCopy.contact;
  protected readonly copy = contactCopy;
  protected readonly siteConfig = siteConfig;
  protected readonly needs = contactConfig.needs;
  protected readonly budgets = contactConfig.budgets;
  protected readonly timelines = contactConfig.timelines;
  protected readonly messageMax = contactConfig.limits.messageMax;
  protected readonly totalSteps = contactCopy.steps.length;
  protected readonly channels: readonly ContactChannel[] = [
    {
      id: 'whatsapp',
      label: contactActions.whatsappDetail,
      value: contactActions.whatsappLabel,
      action: '',
      href: siteConfig.whatsappHref,
      ariaLabel: contactActions.whatsappAriaLabel,
      external: true,
    },
    {
      id: 'phone',
      label: contactActions.phoneDetail,
      value: siteConfig.phoneDisplay,
      action: contactActions.phoneLabel,
      href: siteConfig.telHref,
      ariaLabel: contactActions.phoneAriaLabel,
      external: false,
    },
    {
      id: 'email',
      label: contactActions.emailDetail,
      value: siteConfig.email,
      action: contactActions.emailLabel,
      href: `mailto:${siteConfig.email}`,
      ariaLabel: contactActions.emailAriaLabel,
      external: false,
    },
  ];

  protected readonly form = this.formBuilder.group({
    need: ['', Validators.required],
    budget: ['', Validators.required],
    timeline: ['', Validators.required],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    company: [''],
    phone: [''],
    message: [
      '',
      [
        Validators.required,
        Validators.minLength(contactConfig.limits.messageMin),
        Validators.maxLength(contactConfig.limits.messageMax),
      ],
    ],
    botcheck: [''],
  });

  protected readonly step = signal(1);
  protected readonly status = signal<ContactStatus>('idle');
  protected readonly animateSteps = signal(false);
  protected readonly liveMessage = signal('');
  protected readonly isSending = computed(() => this.status() === 'sending');
  protected readonly currentStep = computed(
    () => contactCopy.steps[this.step() - 1] ?? contactCopy.steps[0],
  );
  protected readonly stepCounter = computed(() =>
    contactCopy.stepCounter
      .replace('{current}', String(this.step()))
      .replace('{total}', String(this.totalSteps)),
  );
  protected readonly successPanel = viewChild<ElementRef<HTMLElement>>('successPanel');

  protected needError(): string {
    const control = this.form.controls.need;
    return control.touched && control.invalid ? contactCopy.errors.need : '';
  }

  protected budgetError(): string {
    const control = this.form.controls.budget;
    return control.touched && control.invalid ? contactCopy.errors.budget : '';
  }

  protected timelineError(): string {
    const control = this.form.controls.timeline;
    return control.touched && control.invalid ? contactCopy.errors.timeline : '';
  }

  protected nameError(): string {
    const control = this.form.controls.name;
    return control.touched && control.invalid ? contactCopy.errors.name : '';
  }

  protected emailError(): string {
    const control = this.form.controls.email;
    if (!control.touched || control.valid) {
      return '';
    }
    return control.hasError('required')
      ? contactCopy.errors.emailRequired
      : contactCopy.errors.emailInvalid;
  }

  protected messageError(): string {
    const control = this.form.controls.message;
    if (!control.touched || control.valid) {
      return '';
    }
    if (control.hasError('required')) {
      return contactCopy.errors.messageRequired;
    }
    return control.hasError('minlength')
      ? contactCopy.errors.messageMin
      : contactCopy.errors.messageMax;
  }

  protected next(): void {
    if (this.isSending() || !this.validateStep(this.step())) {
      return;
    }

    if (this.step() < this.totalSteps) {
      this.animateSteps.set(true);
      this.step.update((current) => current + 1);
      this.focusStepHeading();
    }
  }

  protected back(): void {
    if (this.isSending() || this.step() === 1) {
      return;
    }

    this.status.set('idle');
    this.liveMessage.set('');
    this.animateSteps.set(true);
    this.step.update((current) => current - 1);
    this.focusStepHeading();
  }

  protected async submit(): Promise<void> {
    if (this.isSending() || !this.validateStep(this.totalSteps)) {
      return;
    }

    const values = this.form.getRawValue();
    const enquiry: ContactEnquiry = {
      name: values.name,
      email: values.email,
      company: values.company,
      phone: values.phone,
      service: values.need,
      budget: values.budget,
      timeline: values.timeline,
      message: values.message,
      botcheck: values.botcheck,
    };

    this.status.set('sending');
    this.liveMessage.set('');

    const result = await this.contactService.submit(enquiry, Date.now() - this.startedAt);

    if (result.success) {
      this.status.set('success');
      this.liveMessage.set('');
      this.focusSuccess();
      return;
    }

    this.status.set('error');
    this.liveMessage.set(`${contactCopy.error.lead}${siteConfig.email}${contactCopy.error.tail}`);
  }

  protected fallbackMailto(): string {
    const values = this.form.getRawValue();
    const subject = `${contactConfig.subjectPrefix} ${values.name}`;
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(values.message)}`;
  }

  private validateStep(step: number): boolean {
    if (step === 1) {
      this.form.controls.need.markAsTouched();
      if (this.form.controls.need.invalid) {
        this.focusFirst(['contact-need-0']);
        return false;
      }
      return true;
    }

    if (step === 2) {
      this.form.controls.budget.markAsTouched();
      this.form.controls.timeline.markAsTouched();

      const invalidIds: string[] = [];
      if (this.form.controls.budget.invalid) {
        invalidIds.push('contact-budget');
      }
      if (this.form.controls.timeline.invalid) {
        invalidIds.push('contact-timeline');
      }
      if (invalidIds.length > 0) {
        this.focusFirst(invalidIds);
        return false;
      }
      return true;
    }

    this.form.controls.name.markAsTouched();
    this.form.controls.email.markAsTouched();
    this.form.controls.message.markAsTouched();

    const invalidIds: string[] = [];
    if (this.form.controls.name.invalid) {
      invalidIds.push('contact-name');
    }
    if (this.form.controls.email.invalid) {
      invalidIds.push('contact-email');
    }
    if (this.form.controls.message.invalid) {
      invalidIds.push('contact-message');
    }
    if (invalidIds.length > 0) {
      this.focusFirst(invalidIds);
      return false;
    }
    return true;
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

  private focusStepHeading(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    afterNextRender(
      () => {
        this.host.nativeElement
          .querySelector<HTMLElement>(`#contact-step-heading-${this.step()}`)
          ?.focus();
      },
      { injector: this.injector },
    );
  }

  private focusSuccess(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    afterNextRender(
      () => {
        this.successPanel()?.nativeElement.focus();
      },
      { injector: this.injector },
    );
  }
}
