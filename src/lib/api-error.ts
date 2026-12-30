// The API answered and refused the request, or failed.
export class ApiError extends Error {
  readonly body: unknown;
  readonly status: number;

  constructor(message: string, status: number, body: unknown) {
    super(message);
    this.name = `ApiError ${status}`;
    this.status = status;
    this.body = body;
  }

  static async from(res: Response): Promise<ApiError> {
    const body: unknown = await res.json().catch(() => null);
    const message =
      typeof body === "object" && body && "message" in body
        ? String(body.message)
        : res.statusText;
    return new ApiError(message, res.status, body);
  }
}

// The request got no answer at all, for example without internet.
export class ConnectionError extends Error {
  override readonly name = "ConnectionError";
}
