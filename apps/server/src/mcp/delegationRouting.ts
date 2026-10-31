import {
  OrchestratorMcpFailure,
  type DelegationRoute,
  type DelegationRouting,
  type OrchestratorMcpTarget,
} from "@t3tools/contracts";
import * as Effect from "effect/Effect";

export const resolveDelegationRoute = Effect.fn("resolveDelegationRoute")(function* (
  routing: DelegationRouting,
  route: DelegationRoute,
  target: OrchestratorMcpTarget | undefined,
) {
  if (
    target?.providerInstanceId !== undefined ||
    target?.driverKind !== undefined ||
    target?.model !== undefined ||
    target?.options !== undefined
  ) {
    return yield* new OrchestratorMcpFailure({
      code: "invalid_request",
      message: "Choose a team route or an explicit provider/model target, not both.",
    });
  }
  const selection = routing[route];
  if (selection === null) {
    return yield* new OrchestratorMcpFailure({
      code: "invalid_request",
      message: `Team route '${route}' is not configured. Choose its model in Settings > Providers > Agent team.`,
    });
  }
  return {
    ...target,
    providerInstanceId: selection.instanceId,
    model: selection.model,
    options: selection.options ?? [],
  } satisfies OrchestratorMcpTarget;
});
