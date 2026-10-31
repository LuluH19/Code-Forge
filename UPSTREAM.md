# Provenance de la base Nightly

Source : https://github.com/pingdotgg/t3code/tree/ae521d1d796c

Version de l'application installée : `0.1.6-nightly.20261030.3940`.
Le champ `t3codeCommitHash` du `package.json` embarqué dans l'application
macOS indique `ae521d1d796c`. Les sources ont été récupérées depuis l'archive
GitHub de ce commit, sans modifier l'application installée.

Le dépôt source entier est repris, y compris ses documents, références,
contrats, adaptateurs, clients et tests. Les 518 fichiers `.md` de cette archive
ont été vérifiés octet par octet après import. Le README racine d'origine est
conservé dans `docs/UPSTREAM-README.md` ; le README racine présente Code Forge.
La licence T3 d'origine est conservée dans `LICENSE-T3`.

Les trois skills du dépôt sont `test-t3-app`, `test-t3-mobile` et
`contribution-triage`, sous `.agents/skills/`, avec leurs ressources associées.
Les plugins et skills personnels du runtime Codex/Claude, les dépendances
installées et les données privées de `~/.t3` ne font pas partie de cette archive.

Le raccourci Mistral utilise l'adaptateur ACP déjà présent dans cette Nightly,
avec `source: registry`, `agentId: mistral-vibe` et `distribution: auto`.
Les méthodes d'authentification sont celles annoncées par l'agent officiel.

Référence du fournisseur : https://docs.mistral.ai/vibe/code/
