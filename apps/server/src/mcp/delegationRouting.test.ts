import { ProviderInstanceId, type DelegationRouting } from "@t3tools/contracts";
import { assert, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import { resolveDelegationRoute } from "./delegationRouting.ts";

const routing: DelegationRouting = {
  simple: { instanceId: ProviderInstanceId.make("mistral"), model: "devstral" },
  complex: {
    instanceId: ProviderInstanceId.make("claudeAgent"),
    model: "claude",
    options: [{ id: "effort", value: "high" }],
  },
  local: { instanceId: ProviderInstanceId.make("lmstudio"), model: "lmstudio/qwen/qwen3.5-9b" },
};

it.effect("pins every route to its configured model and clears inherited options", () =>
  Effect.gen(function* () {
    for (const route of ["simple", "complex", "local"] as const) {
      const selection = routing[route]!;
      const target = yield* resolveDelegationRoute(routing, route, undefined);
      assert.deepEqual(target, {
        providerInstanceId: selection.instanceId,
        model: selection.model,
        options: selection.options ?? [],
      });
    }
    const missing = yield* resolveDelegationRoute(
      { ...routing, local: null },
      "local",
      undefined,
    ).pipe(Effect.flip);
    assert.equal(missing.code, "invalid_request");
    assert.include(missing.message, "not configured");
    for (const explicit of [
      { model: "other" },
      { providerInstanceId: ProviderInstanceId.make("codex") },
      { options: [] },
    ]) {
      const conflict = yield* resolveDelegationRoute(routing, "simple", explicit).pipe(Effect.flip);
      assert.equal(conflict.code, "invalid_request");
    }
  }),
);
