import { DepartmentsService } from './departments.service.mjs';

export const departmentsModule = {
  id: 'departments',
  name: 'Departments & Programs',
  category: 'Academic Core',
  routePrefix: '/api/departments',

  registerRoutes(router, { db }) {
    const service = new DepartmentsService(db);

    router.get('/api/departments', () => ({ departments: service.listDepartments() }));
    router.post('/api/departments', (ctx) => ({ statusCode: 201, data: { department: service.createDepartment(ctx.body) } }));
    router.get('/api/departments/programs', (ctx) => ({ programs: service.listPrograms(ctx.query.departmentId) }));
    router.post('/api/departments/programs', (ctx) => ({ statusCode: 201, data: { program: service.createProgram(ctx.body) } }));
  },
};
