export class HttpError extends Error {
  status: number;
  body?: string;

  constructor(
    status: number,
    body?: string
  ) {
    super(`HTTP_${status}`);
    this.name = "HttpError";
    this.status = status;
    this.body = body;
  }
}
