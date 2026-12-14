# PLINT Academy architecture

Status: phase 1. The live `/academy` page is a coming-soon landing page with a waitlist. No LMS code exists yet. This note explains what is in place and how the next phases slot in.

## 1. The lazy feature boundary

```
src/app/academy/
  academy.config.ts      ACADEMY_BASE_PATH and academyHref(); the only source of Academy links
  academy.routes.ts      the feature routes, plus the catalogue provider
  components/            lockup, category icon, roadmap, categories, waitlist
  content/               typed copy and data (academy.ts, categories.ts, path.ts, seo.ts)
  data/                  CourseCatalogue abstraction and the static implementation
  models/                CourseCategory, CourseSummary
  pages/academy-landing/ the landing page and its hero
```

- `app.routes.ts` loads the feature with `loadChildren` at `academy`, so the page, the content and the catalogue stay out of the initial bundle.
- The route config provides `CourseCatalogue` in the lazy injector. Nothing Academy-related is in the root injector.
- Academy code imports from `shared/` and `core/` only. It never imports another page. Other pages may import `ACADEMY_BASE_PATH`; nothing else.
- `ACADEMY_BASE_PATH` is the only hardcoded Academy path in the repository. If the Academy moves to `academy.plintlimited.com`, change that constant (and the router base) and every link follows.
- `environment.academy.status` is typed `'coming-soon' | 'catalogue' | 'lms'`. Only `'coming-soon'` is implemented. Switching it does not add pages: the catalogue and LMS must be built first.

## 2. The catalogue abstraction

```ts
abstract class CourseCatalogue {
  abstract getCategories(): readonly CourseCategory[];
  abstract getCourses(): readonly CourseSummary[];
}
```

- `StaticCourseCatalogue` reads `academy/content/categories.ts`. The `courses` array is empty in phase 1.
- Components inject `CourseCatalogue`; they never read the content file. The landing categories and the waitlist interest chips already come through it.
- To swap in an HTTP implementation: write `HttpCourseCatalogue extends CourseCatalogue`, inject `HttpClient`, return signals or observables mapped to the same two methods, and change the one provider line in `academy.routes.ts`:

```ts
providers: [{ provide: CourseCatalogue, useClass: HttpCourseCatalogue }],
```

- If the API becomes asynchronous, change the abstract methods once (for example to `Promise` or `Observable`) and update the two components that read them. The template and the model types stay the same.
- Keep course list responses small: id, slug, title, category, level and summary. Fetch full course detail only on a course route, in a later phase.

## 3. Planned domain

| Entity      | Purpose                  | Key fields                                                            |
| ----------- | ------------------------ | --------------------------------------------------------------------- |
| Category    | Groups courses           | id, slug, name, summary, iconKey                                      |
| Course      | A published course       | id, slug, title, categoryId, level, summary, objectives, instructorId |
| Module      | Ordered group of lessons | id, courseId, position, title                                         |
| Lesson      | One unit of learning     | id, moduleId, position, title, type, content reference, duration      |
| Instructor  | Person who teaches       | id, display name, bio, photo reference                                |
| Student     | Person who learns        | id, display name, email, account state                                |
| Enrolment   | Student joined a course  | id, studentId, courseId, startedAt, state                             |
| Progress    | Lesson completion        | id, enrolmentId, lessonId, completedAt, score                         |
| Assessment  | Quiz or assignment       | id, courseId, moduleId, questions reference, pass mark                |
| Certificate | Proof of completion      | id, studentId, courseId, issuedAt, serial, verification URL           |
| Payment     | Money received           | id, studentId, courseId, provider reference, amount, currency, state  |

Course, Module and Lesson content should live in the backend (or object storage), not in the Angular bundle. Only public catalogue summaries belong in the app.

## 4. Roadmap phases

1. **Landing and catalogue, with free resources.** Current page, plus a real catalogue read from an API, course detail pages and downloadable resources. No accounts.
2. **Accounts, enrolment and progress.** Student sign-up and sign-in, dashboard, enrolment, lesson completion and progress tracking.
3. **Assessments and certificates.** Quizzes, assignments, pass marks, certificate issue and a public verification page.
4. **Instructor and course management.** Instructor accounts, course authoring, module and lesson ordering, review and publish workflow.
5. **Paid courses, live classes and virtual training.** Payments, paid enrolment, live sessions, attendance and recordings.

Each phase adds tables, endpoints and routes. Phases 2 to 5 all need the backend below.

## 5. Backend requirements

Accounts, stored data, uploads and payments cannot run in this static site. The recommended backend:

- **API:** ASP.NET Core Web API, matching the .NET stack already offered on the services pages.
- **Database:** PostgreSQL. Use migrations, and keep student records separate from catalogue records.
- **Auth:** token or cookie auth with refresh, password hashing, email verification, password reset and role checks for student, instructor and admin. Add rate limiting on auth endpoints.
- **Files:** object storage for images, video and documents, with signed URLs. Do not serve paid media from a public bucket.
- **Payments:** a Nigerian provider such as Paystack, using server-side verification and webhooks. Never trust an amount sent by the client.
- **Video and live classes:** a hosted video provider for recordings, plus a live-class provider (for example a meeting or webinar service) for scheduled sessions.
- **Email:** a transactional provider for verification, waitlist and enrolment mail.

The waitlist stays on Web3Forms until the backend exists; the Academy waitlist fields are already sent with `form: academy-waitlist`, so they can be routed or imported later.

### Deployment options

1. **One app, API under `/academy`.** The Angular site keeps `/academy`; the API is served from the same origin (for example `/academy/api`) behind the same domain. Simpler cookies, no CORS, one deploy target. Best if PLINT hosts the API on Cloudflare or a single server.
2. **Separate Academy app at `academy.plintlimited.com`.** A second Angular build shares a design-system package (tokens, button, mark, stack) and calls the API on its own origin. Cleaner separation and independent releases, at the cost of a shared package, CORS and cross-domain auth.

Option 1 suits the current repository. Option 2 only makes sense once the Academy has its own team and release cycle.

## 6. SEO and routing notes

- `/academy` is prerendered and listed in `sitemap.xml`. Its title is set with `fullTitle` so the legal-name suffix is not added twice.
- Academy routes must keep one `h1` per page, unique titles and descriptions under 160 characters, and a canonical URL.
- In-page links use `#waitlist` and `#categories`; the header offset comes from `scroll-padding-top`, so anchors do not hide under the sticky header.
- Future course routes should follow `ACADEMY_BASE_PATH + '/courses/' + slug`, be prerendered from the catalogue at build time when the list is public, and fall back to client rendering for student-only pages.
- Student and instructor areas must never be prerendered. Mark them `RenderMode.Client` in `app.routes.server.ts` and keep them out of the sitemap.
- Add `Course` structured data only when real courses exist.

## 7. Decisions still to be made

- Hosting for the API and database, and who runs backups.
- Auth approach: cookie sessions on one domain, or tokens for the separate-app option.
- Whether courses are free, paid or mixed at launch, and the refund policy.
- Certificate design, serial format and whether verification is public.
- Payment provider account, currency handling and VAT treatment.
- Video hosting budget and limits, plus live-class provider.
- Whether instructors are staff only or external, and how they are approved.
- Content language and accessibility standard for lesson material.
- Data retention for student records and certificates.
- Whether the Academy gets its own brand page beyond the shared PLINT design system.
