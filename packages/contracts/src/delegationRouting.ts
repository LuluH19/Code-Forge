import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";
import { ModelSelection } from "./modelSelection.ts";

export const DelegationRoute = Schema.Literals(["simple", "complex", "local"]);
export type DelegationRoute = typeof DelegationRoute.Type;

export const DelegationRouting = Schema.Struct({
  simple: Schema.NullOr(ModelSelection).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  complex: Schema.NullOr(ModelSelection).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  local: Schema.NullOr(ModelSelection).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
});
export type DelegationRouting = typeof DelegationRouting.Type;
