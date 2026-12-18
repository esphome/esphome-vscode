// Release schema the tests run against. The dev schema changes every day, so
// a fixed release keeps the results stable. Set ESPHOME_SCHEMA_VERSION to run
// against another one, for example `dev`.
export const TEST_SCHEMA_VERSION =
  process.env.ESPHOME_SCHEMA_VERSION ?? "2026.6.0";
