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

## Équipe d’agents et modèles locaux

Dans **Settings → Providers → Agent team**, associer un modèle à chaque catégorie :

- **Simple tasks** : Mistral pour les petites tâches bien délimitées.
- **Complex tasks** : Claude pour l’architecture, les bugs difficiles ou les revues.
- **Local tasks** : un modèle LM Studio, par exemple Qwen.

Le modèle choisi dans la conversation reste le coordinateur : démarrer avec Sol
lui permet de distribuer les sous-tâches puis de réunir leurs résultats. Le choix
de la catégorie est effectué par le coordinateur, pas par un score automatique
de complexité. Une catégorie peut rester désactivée. Les réglages s’appliquent
aux conversations de cet environnement, y compris celles pilotées à distance.
Les agents enfants ne créent pas d’autres délégations automatiquement.

Pour Qwen, démarrer le serveur local dans LM Studio sur le port **1234**, puis
ajouter **LM Studio (local models)** dans **Add provider**. OpenCode 2 est fourni
comme dépendance de développement et découvre les modèles exposés par LM Studio.
Actualiser les fournisseurs, puis choisir le modèle `lmstudio/…` dans **Local
tasks**. `pnpm lmstudio:models` permet de consulter l’inventaire local. Dans une
installation desktop distribuée séparément, OpenCode 2 doit aussi être disponible
sur la machine qui exécute le serveur. Un autre port ou une autre machine se
configure dans les paramètres LM Studio d’OpenCode.

Une route fixe le fournisseur, le modèle et ses options : un modèle indisponible
ou désactivé pour le projet produit une erreur, sans repli vers le cloud. Le nom
« Local tasks » désigne le modèle choisi ; sélectionner un modèle cloud dans cette
catégorie l’enverrait à ce fournisseur. La conversation du coordinateur reste chez
son propre fournisseur : utiliser Qwen pour un enfant ne rend pas une conversation
Sol intégralement locale.

Exemple : « Utilise mon équipe : confie à Mistral la mise à jour des liens, à Claude
la revue d’architecture, et à Qwen l’analyse locale des fichiers. Intègre les
résultats et vérifie le changement. »

La connexion native des comptes et le serveur LM Studio doivent être disponibles
pour les utiliser réellement. La délégation passe par les mêmes permissions,
conversations enfants, retours de résultats et mécanismes d’annulation que les
agents existants.
