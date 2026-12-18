// Release schema the tests run against. The dev schema changes every day, so
// a release keeps the results stable. CI sets ESPHOME_SCHEMA_VERSION to the
// latest ESPHome release; this is the fallback for a local run.
export const TEST_SCHEMA_VERSION =
  process.env.ESPHOME_SCHEMA_VERSION || "2026.12.1";
