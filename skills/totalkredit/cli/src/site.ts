// The site this CLI skill wraps. Totalkredit's rate tables are public: the API answers
// without a cookie or token, so there is no login and no bootstrap.
import { defineSite, type Auth } from "./runtime/site";

export default defineSite({
  plugin: "totalkredit",
  skill: "totalkredit",
  repo: "hoaj/totalkredit-plugin",
  version: "0.3.0",
  generatedWith: "0.29.0",
  origin: "https://www.totalkredit.dk",
  auth: "none" as Auth,
  needsChrome: false,
  dailyCheck: true,
});
