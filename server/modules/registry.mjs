import { authModule } from './auth/auth.routes.mjs';
import { rbacModule } from './rbac/rbac.routes.mjs';
import { profilesModule } from './profiles/profiles.routes.mjs';
import { departmentsModule } from './departments/departments.routes.mjs';
import { coursesModule } from './courses/courses.routes.mjs';
import { sectionsModule } from './sections/sections.routes.mjs';
import { enrollmentModule } from './enrollment/enrollment.routes.mjs';
import { attendanceModule } from './attendance/attendance.routes.mjs';
import { assignmentsModule } from './assignments/assignments.routes.mjs';
import { gradebookModule } from './gradebook/gradebook.routes.mjs';
import { aiAdvisorModule } from './ai-advisor/ai-advisor.routes.mjs';
import { aiTutorModule } from './ai-tutor/ai-tutor.routes.mjs';
import { lmsContentModule } from './lms-content/lms-content.routes.mjs';
import { discussionsModule } from './discussions/discussions.routes.mjs';
import { messagingModule } from './messaging/messaging.routes.mjs';
import { notificationsModule } from './notifications/notifications.routes.mjs';
import { calendarModule } from './calendar/calendar.routes.mjs';
import { eventsModule } from './events/events.routes.mjs';
import { libraryModule } from './library/library.routes.mjs';
import { housingModule } from './housing/housing.routes.mjs';
import { financeModule } from './finance/finance.routes.mjs';
import { careerModule } from './career/career.routes.mjs';
import { researchModule } from './research/research.routes.mjs';
import { analyticsModule } from './analytics/analytics.routes.mjs';
import { adminModule } from './admin/admin.routes.mjs';

/**
 * Central module registry for CampusSphere AI.
 * Each module registers its metadata and HTTP routes cleanly as modules are added.
 */
export const REGISTERED_MODULES = [
  authModule,
  rbacModule,
  profilesModule,
  departmentsModule,
  coursesModule,
  sectionsModule,
  enrollmentModule,
  attendanceModule,
  assignmentsModule,
  gradebookModule,
  aiAdvisorModule,
  aiTutorModule,
  lmsContentModule,
  discussionsModule,
  messagingModule,
  notificationsModule,
  calendarModule,
  eventsModule,
  libraryModule,
  housingModule,
  financeModule,
  careerModule,
  researchModule,
  analyticsModule,
  adminModule,
];

export function registerModules(router, context) {
  for (const mod of REGISTERED_MODULES) {
    if (typeof mod.registerRoutes === 'function') {
      mod.registerRoutes(router, context);
    }
  }
}
