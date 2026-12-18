import "mocha";
import { getCompletionsFor, testCompletionHaveLabels } from "./shared";
import { setVersion } from "../src/connection-source";
import { TEST_SCHEMA_VERSION } from "./schema-version";

describe("completion-sensors", () => {
  before(async function () {
    setVersion(TEST_SCHEMA_VERSION);
  });
  it("list sgp4x members", async () => {
    const result = await getCompletionsFor(
      `
sensor:
  - platform: sgp4x
    `,
    );
    testCompletionHaveLabels(result, ["id", "compensation", "store_baseline"]);
  });
});
