export interface AcademyHeroCopy {
  readonly heading: string;
  readonly lede: string;
  readonly badge: string;
  readonly primaryAction: string;
  readonly secondaryAction: string;
  readonly stackLabel: string;
  readonly chipsLabel: string;
}

export interface RoadmapCopy {
  readonly heading: string;
  readonly intro: string;
  readonly groups: readonly {
    readonly id: string;
    readonly label: string;
    readonly items: readonly string[];
  }[];
}

export interface CategoriesCopy {
  readonly heading: string;
  readonly intro: string;
  readonly note: string;
  readonly listLabel: string;
}

export interface AudienceCopy {
  readonly heading: string;
  readonly intro: string;
  readonly groups: readonly {
    readonly id: string;
    readonly title: string;
    readonly body: string;
  }[];
}

export interface WaitlistCopy {
  readonly heading: string;
  readonly body: string;
  readonly formLabel: string;
  readonly honeypotLabel: string;
  readonly fields: {
    readonly name: string;
    readonly email: string;
    readonly interests: string;
    readonly role: string;
    readonly phone: string;
  };
  readonly interestsHint: string;
  readonly roles: readonly string[];
  readonly submit: string;
  readonly sending: string;
  readonly privacyNote: string;
  readonly errors: {
    readonly name: string;
    readonly emailRequired: string;
    readonly emailInvalid: string;
  };
  readonly successLead: string;
  readonly successBody: string;
  readonly duplicateNotice: string;
  readonly errorLead: string;
  readonly errorMid: string;
  readonly whatsappLabel: string;
  readonly errorTail: string;
  readonly errorSubject: string;
  readonly causeLabel: string;
}

export const academyCopy = {
  brand: {
    lockupLabel: 'PLINT ACADEMY',
  },
  hero: {
    heading: 'Learn. Build. Innovate.',
    lede: 'PLINT Academy is a digital learning and technology development initiative by PLINT LIMITED, created to help people learn digital skills, technology subjects and professional skills.',
    badge: 'Launching soon',
    primaryAction: 'Join the waitlist',
    secondaryAction: 'Explore the categories',
    stackLabel: 'The PLINT Academy path, from foundations at the base to certification on top',
    chipsLabel: 'Choose a stage',
  } satisfies AcademyHeroCopy,
  roadmap: {
    heading: 'Built to grow with you',
    intro:
      'The Academy opens in stages. These are the parts we are working on, in the order we plan to release them.',
    groups: [
      {
        id: 'launching',
        label: 'Launching first',
        items: ['Course categories and catalogue', 'Free learning resources'],
      },
      {
        id: 'next',
        label: 'Coming next',
        items: [
          'Student accounts and dashboard',
          'Course enrolment and progress tracking',
          'Online assessments and certificates',
        ],
      },
      {
        id: 'later',
        label: 'Later',
        items: [
          'Instructor and course management',
          'Paid courses',
          'Live classes and virtual training',
        ],
      },
    ],
  } satisfies RoadmapCopy,
  categories: {
    heading: 'What you will be able to learn',
    intro:
      'Ten subject areas, each with a path from the basics to work you can show. Courses and resources come first; the catalogue opens after that.',
    note: 'Coming soon. The categories are being prepared.',
    listLabel: 'Planned course categories',
  } satisfies CategoriesCopy,
  audience: {
    heading: 'Who it is for',
    intro: 'The Academy is open to anyone who wants to learn, at any stage of their career.',
    groups: [
      {
        id: 'students',
        title: 'Students and beginners',
        body: 'Start with digital literacy and computer fundamentals, then choose a subject and build from there. No previous experience is needed.',
      },
      {
        id: 'professionals',
        title: 'Professionals upgrading their skills',
        body: 'Study the specific tools and practices your work needs, at your own pace, with projects you can apply on the job.',
      },
      {
        id: 'organisations',
        title: 'Organisations training their teams',
        body: 'Plan learning for a team, track progress and give staff a shared base of skills. Talk to us about group access.',
      },
    ],
  } satisfies AudienceCopy,
  waitlist: {
    heading: 'Be the first to know',
    body: 'PLINT Academy is being built. Join the waitlist and we will email you when courses open.',
    formLabel: 'Academy waitlist form',
    honeypotLabel: 'Leave this field empty',
    fields: {
      name: 'Full name',
      email: 'Email address',
      interests: 'What are you interested in?',
      role: 'I am joining as',
      phone: 'WhatsApp or phone (optional)',
    },
    interestsHint: 'Choose any that apply. You can skip this.',
    roles: ['Learner', 'Instructor', 'Organisation'],
    submit: 'Join the waitlist',
    sending: 'Sending…',
    privacyNote: 'We only use your details to tell you about PLINT Academy.',
    errors: {
      name: 'Enter your full name.',
      emailRequired: 'Enter your email address.',
      emailInvalid: 'Enter a valid email address.',
    },
    successLead: 'You are on the list.',
    successBody: 'We will email you when PLINT Academy opens.',
    duplicateNotice: 'This email address is already on the list.',
    errorLead: 'Your details were not sent. Check your connection and try again, or email ',
    errorMid: ', or message us on ',
    whatsappLabel: 'WhatsApp',
    errorTail: '.',
    errorSubject: 'Academy waitlist',
    causeLabel: 'Delivery cause',
  } satisfies WaitlistCopy,
  closing:
    'PLINT Academy is a digital learning and technology development initiative by PLINT LIMITED.',
} as const;
