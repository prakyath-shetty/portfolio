import type { NextFunction, Request, Response } from 'express';

interface HttpError extends Error {
  status?: number;
  statusCode?: number;
  type?: string;
}

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const err = error as HttpError | null;
  const rawStatus = err?.status ?? err?.statusCode;

  const isJsonSyntaxError =
    error instanceof SyntaxError && err?.type === 'entity.parse.failed';

  if (
    isJsonSyntaxError ||
    (typeof rawStatus === 'number' && rawStatus >= 400 && rawStatus < 500)
  ) {
    res.status(rawStatus && rawStatus >= 400 && rawStatus < 500 ? rawStatus : 400).json({
      success: false,
      message: isJsonSyntaxError
        ? 'Invalid JSON payload'
        : err?.message || 'Bad request',
    });
    return;
  }

  console.error(error);

  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
};
