import { createRequire } from "node:module";
import { expect, it } from "vitest";

const installed = createRequire(import.meta.url);

it("installs matching React and React DOM versions so the editor can mount", () => {
  expect(installed("react-dom/package.json").version).toBe(
    installed("react/package.json").version,
  );
});
