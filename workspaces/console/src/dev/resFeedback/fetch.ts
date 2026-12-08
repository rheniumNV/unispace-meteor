import { fetchFeedback } from "@mirage-x/mirror";

import { config } from "./config.js";

const feedbackLink = config.feedbackLink;

if (!feedbackLink) {
  throw new Error("FEEDBACK_LINK is not set.");
}

await fetchFeedback({
  link: feedbackLink,
  outputPath: import.meta.dirname,
});
