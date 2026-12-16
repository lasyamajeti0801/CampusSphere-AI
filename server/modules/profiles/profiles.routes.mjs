import { ProfilesService } from './profiles.service.mjs';

export const profilesModule = {
  id: 'profiles',
  name: 'Student & Faculty Profiles',
  category: 'Campus Directory',
  routePrefix: '/api/profiles',

  registerRoutes(router, { db }) {
    const service = new ProfilesService(db);

    router.get('/api/profiles', (ctx) => ({
      profiles: service.search({
        classification: ctx.query.classification,
        q: ctx.query.q,
        limit: ctx.query.limit ? Number(ctx.query.limit) : 50,
      }),
    }));

    router.post('/api/profiles', (ctx) => ({
      statusCode: 201,
      data: { profile: service.upsertProfile(ctx.body) },
    }));

    router.get('/api/profiles/:userId', (ctx) => ({
      profile: service.getByUserId(ctx.params.userId),
    }));
  },
};
