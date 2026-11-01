import type { DelegationRoute, DelegationRouting, ServerProvider } from "@t3tools/contracts";
import { createModelSelection } from "@t3tools/shared/model";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "../ui/select";
import { SettingsRow, SettingsSection } from "./settingsLayout";

const routes: ReadonlyArray<{ value: DelegationRoute; title: string; description: string }> = [
  {
    value: "simple",
    title: "Simple tasks",
    description: "Small, well-defined changes and routine checks. For example, Mistral.",
  },
  {
    value: "complex",
    title: "Complex tasks",
    description: "Architecture, difficult bugs and detailed reviews. For example, Claude.",
  },
  {
    value: "local",
    title: "Local tasks",
    description: "Work assigned to your local model. Choose an LM Studio model such as Qwen.",
  },
];

export function AgentTeamSettings({
  routing,
  providers,
  readOnly,
  onChange,
}: {
  readonly routing: DelegationRouting;
  readonly providers: ReadonlyArray<ServerProvider>;
  readonly readOnly: boolean;
  readonly onChange: (routing: DelegationRouting) => void;
}) {
  const choices = providers.flatMap((provider) =>
    provider.models.map((model) => ({
      value: JSON.stringify([provider.instanceId, model.slug]),
      label: `${provider.displayName ?? provider.instanceId} · ${model.name}`,
      selection: createModelSelection(provider.instanceId, model.slug),
      disabled: !provider.enabled,
    })),
  );
  return (
    <SettingsSection id="agent-team" title="Agent team">
      <p className="text-xs text-muted-foreground">
        Configure routes once. The model running your conversation automatically chooses suitable
        specialists from your normal requests, collects their results, and checks the final change.
        You do not need to name the team or models in each message. Disabled routes run no work;
        unavailable models report an error instead of switching providers. Children do not delegate
        again.
      </p>
      {routes.map((route) => {
        const selection = routing[route.value];
        const selectedValue = selection
          ? JSON.stringify([selection.instanceId, selection.model])
          : "off";
        const items = [
          { value: "off", label: "Disabled", disabled: false },
          ...choices,
          ...(selection && !choices.some((choice) => choice.value === selectedValue)
            ? [
                {
                  value: selectedValue,
                  label: `${selection.instanceId} · ${selection.model} (unavailable)`,
                  disabled: true,
                },
              ]
            : []),
        ];
        return (
          <SettingsRow
            key={route.value}
            title={route.title}
            description={route.description}
            control={
              <Select
                items={items}
                value={selectedValue}
                disabled={readOnly}
                onValueChange={(value) => {
                  if (value === null) return;
                  const next =
                    value === "off"
                      ? null
                      : choices.find((choice) => choice.value === value)?.selection;
                  if (next !== undefined) onChange({ ...routing, [route.value]: next });
                }}
              >
                <SelectTrigger size="sm" aria-label={`${route.title} model`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup>
                  {items.map((item) => (
                    <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            }
          />
        );
      })}
    </SettingsSection>
  );
}
