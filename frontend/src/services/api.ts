import type {
  ApiResponse,
  Certificate,
  ContactPayload,
  Education,
  Experience,
  HealthResponse,
  Profile,
  Project,
  Skill,
} from '../types/portfolio';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

const REQUEST_TIMEOUT_MS = 2800;

async function fetchJson<T>(
  path: string,
  init?: RequestInit,
  timeoutMs = REQUEST_TIMEOUT_MS,
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage =
        data?.errors?.[0]?.message ||
        data?.message ||
        `Request failed (${response.status})`;
      throw new Error(errorMessage);
    }

    return data as T;
  } finally {
    window.clearTimeout(timer);
  }
}

export const api = {
  baseUrl: API_BASE_URL,

  getHealth: async (): Promise<HealthResponse> => {
    const start = performance.now();
    const data = await fetchJson<HealthResponse>('/health', undefined, 2200);
    return {
      ...data,
      latencyMs: Math.round(performance.now() - start),
    };
  },

  getProfile: (): Promise<ApiResponse<Profile>> =>
    fetchJson<ApiResponse<Profile>>('/profile'),

  getProjects: (): Promise<ApiResponse<Project[]>> =>
    fetchJson<ApiResponse<Project[]>>('/projects'),

  getProjectBySlug: (slug: string): Promise<ApiResponse<Project>> =>
    fetchJson<ApiResponse<Project>>(`/projects/${encodeURIComponent(slug)}`),

  getExperience: (): Promise<ApiResponse<Experience[]>> =>
    fetchJson<ApiResponse<Experience[]>>('/experience'),

  getSkills: (): Promise<ApiResponse<Skill[]>> =>
    fetchJson<ApiResponse<Skill[]>>('/skills'),

  getEducation: (): Promise<ApiResponse<Education[]>> =>
    fetchJson<ApiResponse<Education[]>>('/education'),

  getCertificates: (): Promise<ApiResponse<Certificate[]>> =>
    fetchJson<ApiResponse<Certificate[]>>('/certificates'),

  sendContactMessage: (
    payload: ContactPayload,
  ): Promise<ApiResponse<unknown>> =>
    fetchJson<ApiResponse<unknown>>(
      '/contact',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
      6000,
    ),
};
