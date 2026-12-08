import type { LogLevel } from "@mirage-x/server";

type Config = {
  appCode: string;
  logLevel: LogLevel;
  mirage: {
    url: string;
    port: string;
    serverId: string;
  };
  auth: {
    url: string;
    defaultAuthenticationToken?: string;
  };
  dev: {
    performanceTest: boolean;
  };
  platform: {
    api: {
      url: string;
    };
  };
};

const {
  MIRAGE_URL,
  MIRAGE_PORT,
  MIRAGE_SERVER_ID,
  AUTH_URL,
  APP_CODE,
  PERFORMANCE_TEST_CODE,
  PLATFORM_API_URL,
  DEFAULT_AUTHENTICATION_TOKEN,
  LOG_LEVEL,
} = process.env;

const logLevels: readonly LogLevel[] = ["debug", "info", "warn", "error", "fatal"];

const isLogLevel = (value: string | undefined): value is LogLevel =>
  logLevels.some((level) => level === value);

if (LOG_LEVEL !== undefined && !isLogLevel(LOG_LEVEL)) {
  console.warn(`LOG_LEVEL=${LOG_LEVEL} is invalid. use default value info`);
}

export const config: Config = {
  appCode: APP_CODE ?? "PlanetaryDefenseLab",
  logLevel: isLogLevel(LOG_LEVEL) ? LOG_LEVEL : "info",
  mirage: {
    url: MIRAGE_URL ?? "http://localhost:3000/",
    port: MIRAGE_PORT ?? "3000",
    serverId: MIRAGE_SERVER_ID ?? "xxx",
  },
  auth: {
    url: AUTH_URL ?? "https://auth.resonite.love/",
    defaultAuthenticationToken:
      DEFAULT_AUTHENTICATION_TOKEN === ""
        ? undefined
        : DEFAULT_AUTHENTICATION_TOKEN,
  },
  dev: {
    performanceTest: PERFORMANCE_TEST_CODE === "PERFORMANCE_TEST",
  },
  platform: {
    api: {
      url: PLATFORM_API_URL ?? "https://api.resonite.com/",
    },
  },
};
