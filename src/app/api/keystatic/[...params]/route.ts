import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// У GitHub-режимі зібраного сайту Keystatic кидає помилку, якщо немає його змінних, і збірка падає.
// Поки змінних немає, API відповідає поясненням замість помилки.
const notConfigured =
  config.storage.kind === "github" &&
  process.env.NODE_ENV !== "development" &&
  !(process.env.KEYSTATIC_GITHUB_CLIENT_ID && process.env.KEYSTATIC_GITHUB_CLIENT_SECRET && process.env.KEYSTATIC_SECRET);

const unavailable = () => new Response("Keystatic is not configured: add its environment variables and redeploy.", { status: 503 });

export const { GET, POST } = notConfigured ? { GET: unavailable, POST: unavailable } : makeRouteHandler({ config });
