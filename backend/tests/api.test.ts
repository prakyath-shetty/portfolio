import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockDb = {
  orm: {
    public: {
      Profile: {
        first: vi.fn(),
      },
      Project: {
        include: vi.fn(),
        where: vi.fn(),
      },
      Experience: {
        all: vi.fn(),
      },
      Skill: {
        all: vi.fn(),
      },
      Education: {
        all: vi.fn(),
      },
      Certificate: {
        all: vi.fn(),
      },
      ContactMessage: {
        create: vi.fn(),
      },
    },
  },
};

vi.mock('../src/prisma/db.js', () => ({
  db: mockDb,
}));

const { default: app } = await import('../src/app.js');

describe('Portfolio API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('GET /api/v1/health returns 200 when database query succeeds', async () => {
    mockDb.orm.public.Profile.first.mockResolvedValue({ id: 1, name: 'G. Prakyath S. Shetty' });

    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      success: true,
      message: 'Portfolio API is running',
      database: 'connected',
    });
  });

  it('GET /api/v1/health returns 503 when database is unavailable', async () => {
    mockDb.orm.public.Profile.first.mockRejectedValue(new Error('DB connection refused'));

    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(503);
    expect(res.body).toEqual({
      success: false,
      message: 'Portfolio API is running',
      database: 'disconnected',
    });
  });

  it('returns JSON 404 for unknown routes', async () => {
    const res = await request(app).get('/api/v1/non-existent-endpoint');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      success: false,
      message: 'Route not found',
    });
  });

  it('returns 400 JSON error for malformed JSON payloads', async () => {
    const res = await request(app)
      .post('/api/v1/contact')
      .set('Content-Type', 'application/json')
      .send('{"name": "invalid json"');

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('Invalid JSON payload');
  });

  it('GET /api/v1/profile returns 404 when profile is missing and 200 when found', async () => {
    mockDb.orm.public.Profile.first.mockResolvedValueOnce(null);
    const missing = await request(app).get('/api/v1/profile');
    expect(missing.status).toBe(404);

    mockDb.orm.public.Profile.first.mockResolvedValueOnce({
      id: 1,
      name: 'G. Prakyath S. Shetty',
      email: 'gprakyathsshetty@gmail.com',
    });
    const found = await request(app).get('/api/v1/profile');
    expect(found.status).toBe(200);
    expect(found.body.data.name).toBe('G. Prakyath S. Shetty');
  });

  it('POST /api/v1/contact validates payload and persists valid messages', async () => {
    const invalid = await request(app).post('/api/v1/contact').send({
      name: 'A',
      email: 'not-an-email',
      message: 'short',
    });
    expect(invalid.status).toBe(400);
    expect(invalid.body.success).toBe(false);

    mockDb.orm.public.ContactMessage.create.mockResolvedValue({
      id: 42,
      name: 'Recruiter',
      email: 'recruiter@example.com',
      subject: 'Internship',
      message: 'Interested in connecting regarding backend roles.',
    });

    const valid = await request(app).post('/api/v1/contact').send({
      name: 'Recruiter',
      email: 'recruiter@example.com',
      subject: 'Internship',
      message: 'Interested in connecting regarding backend roles.',
    });

    expect(valid.status).toBe(201);
    expect(valid.body.success).toBe(true);
    expect(mockDb.orm.public.ContactMessage.create).toHaveBeenCalledTimes(1);
  });
});
