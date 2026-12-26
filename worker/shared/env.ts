import type { LiveRoom } from '../stats/live-room';

export interface Env {
  ASSETS: Fetcher;
  CREATE_LIMIT: RateLimit;
  READ_LIMIT: RateLimit;
  LIVE_ROOM: DurableObjectNamespace<LiveRoom>;
  TURSO_URL: string;
  TURSO_TOKEN: string;
}
