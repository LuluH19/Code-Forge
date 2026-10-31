# Code Forge

Code Forge reprend la base open source de **T3 Code Nightly
0.1.6-nightly.20261030.3940**, au commit `ae521d1d796c` : contrôle des agents,
projets, conversations, terminal, modifications Git, outils MCP, tâches
planifiées et clients web, desktop et mobile.

Les sources, les **518 fichiers Markdown** et les **3 skills du dépôt Nightly**
sont inclus. Leur provenance est décrite dans [UPSTREAM.md](UPSTREAM.md).

## Démarrer

Prérequis de la version Nightly : Node.js **26.12.1** et pnpm **12.14.0**.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Le terminal affiche l'adresse locale et le lien d'association. Pour le client
Electron, utiliser `pnpm dev:desktop`. Les commandes de développement de Code
Forge utilisent `.code-forge/`, ignoré par Git, sans importer les conversations
ou les secrets de l'installation T3. Le profil Electron est également séparé.

## Connecter une IA

Dans **Settings → Providers → Add provider**, choisir le fournisseur puis suivre
son parcours de connexion. Les mécanismes Nightly sont conservés, notamment
l'ajout de comptes ChatGPT et les méthodes annoncées par les agents ACP.

**Mistral Vibe** est directement accessible dans cette fenêtre :

1. Cliquer sur **Mistral Vibe** et choisir le nom du compte.
2. Cliquer sur **Continue to sign-in**.
3. Suivre la méthode de connexion annoncée par Mistral Vibe.
4. Sélectionner un modèle disponible dans une conversation.

Mistral utilise l'agent officiel `mistral-vibe` du registre ACP. Le serveur de
l'environnement choisi résout sa distribution et lance son authentification
native ; le client n'invente pas de connexion OAuth. Une connexion réseau et le
runtime requis par la distribution sont nécessaires. Les erreurs de préparation
et d'authentification apparaissent dans le parcours existant. La déconnexion se
fait depuis les paramètres du fournisseur lorsque l'agent la prend en charge.

Les identifiants ne sont pas inclus dans le dépôt. Les services hébergés T3
(comptes cloud, relais, publication et mises à jour) restent des intégrations
amont et ne constituent pas un hébergement Code Forge indépendant. Les noms
internes et une partie de l'interface portent encore le nom T3 Code.

## Documentation et skills

- [Guide utilisateur](docs/user/)
- [Développement](docs/operations/development.md)
- [Instructions des agents](AGENTS.md)
- [Skills du projet](.agents/skills/)
- [README original](docs/UPSTREAM-README.md)

Code Forge conserve sa [licence MIT](LICENSE), ainsi que la
[licence MIT de T3 Tools](LICENSE-T3) et les licences tierces importées.
