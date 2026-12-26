export interface Env {
  ASSETS: Fetcher;
  CREATE_LIMIT: RateLimit;
  READ_LIMIT: RateLimit;
  TURSO_URL: string;
  TURSO_TOKEN: string;
}
