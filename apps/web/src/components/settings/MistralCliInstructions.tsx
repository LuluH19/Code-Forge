import { SettingsRow } from "./settingsLayout";

export function MistralCliInstructions() {
  return (
    <section aria-label="Mistral Vibe CLI setup">
      <SettingsRow
        title="Install Mistral Vibe"
        description={
          <>
            On the machine running this environment, install the official CLI with{" "}
            <code>uv tool install mistral-vibe</code>. Python 3.12 or newer is required.{" "}
            <a
              href="https://github.com/mistralai/mistral-vibe#readme"
              target="_blank"
              rel="noreferrer"
            >
              Installation guide
            </a>
          </>
        }
      />
      <SettingsRow
        title="Connect Mistral"
        description={
          <>
            Run <code>vibe --setup</code> or launch <code>vibe</code> and follow its sign-in setup.
            Code Forge uses the same installation and credentials through <code>vibe-acp</code>.
            After signing in, refresh the provider or use Sign in below when offered by Vibe.
          </>
        }
      />
    </section>
  );
}
