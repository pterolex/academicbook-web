import { init } from "@sentry/nextjs";

const dsn = process.env.SENTRY_DSN ?? process.env.NEXT_PUBLIC_SENTRY_DSN;

// Parts of header, cookie and query names that can carry a client address.
const PII_KEYS = ["forwarded", "-ip", "remote-", "via", "-user"];

init({
  dsn,
  enabled: !!dsn,
  environment: process.env.NODE_ENV,
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,
  // The SDK sends user IPs and request bodies unless told otherwise. Keep them
  // out of edge events, as before v11.
  dataCollection: {
    userInfo: false,
    cookies: { deny: PII_KEYS },
    httpHeaders: { request: { deny: PII_KEYS }, response: { deny: PII_KEYS } },
    httpBodies: [],
    urlQueryParams: { deny: PII_KEYS },
    genAI: { inputs: false, outputs: false },
    databaseQueryData: false,
    queues: false,
    graphQL: { document: true, variables: false },
  },
});
