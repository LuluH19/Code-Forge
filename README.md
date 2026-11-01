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

**Mistral Vibe** utilise le CLI officiel, comme les autres fournisseurs :

```sh
uv tool install mistral-vibe
vibe --setup
```

Python 3.12 ou plus récent est requis. Il est aussi possible de lancer `vibe`
et de suivre sa configuration de connexion. Voir le
[dépôt officiel](https://github.com/mistralai/mistral-vibe) pour les autres
méthodes d’installation.

Dans **Add provider**, choisir **Mistral Vibe**, puis **Next** et **Continue to
sign-in**. Code Forge lance le `vibe-acp` de cette installation et reprend ses
identifiants. Si le CLI propose une connexion dans l’application, suivre ce
parcours ; sinon, utiliser `vibe --setup` dans le terminal de la machine qui
exécute le serveur, puis actualiser le fournisseur.

Le **Binary path** permet de sélectionner un autre `vibe-acp`. Par défaut,
Code Forge privilégie celui qui est installé à côté du `vibe` principal, pour
éviter de mélanger deux versions. Les installations Mistral précédemment ajoutées
via ACP Registry restent utilisables ; le nouveau fournisseur natif est distinct.

Les identifiants ne sont pas inclus dans le dépôt. Code Forge utilise son propre
serveur Node et sa base SQLite locale. La télémétrie et les mises à jour automatiques
sont désactivées par défaut ; le catalogue des modèles est fourni avec le code.
Aucun compte T3 Connect ni relais T3 n’est nécessaire. Les fournisseurs IA hébergés
continuent de communiquer avec leurs services respectifs ; LM Studio reste local.

## Héberger son propre serveur

Le serveur et la base sont déjà inclus dans ce dépôt. Pour une installation distante,
installer Code Forge et les CLI des fournisseurs sur ta machine serveur, puis lancer
`pnpm dev` pour le développement. Le client web et son API utilisent la même origine.
Pour distribuer une version compilée, construire le paquet serveur avec
`node apps/server/scripts/cli.ts build`, puis lancer son entrée `apps/server/dist/bin.mjs`
avec `node apps/server/dist/bin.mjs serve --home-dir /chemin/vers/code-forge-data`
(voir `--help` pour les options d’écoute et d’association).

Conserver le répertoire de données du serveur sur un disque persistant et sauvegarder
sa base SQLite avec les fichiers de configuration et les secrets. Pour l’exposer sur
Internet, utiliser ton domaine, HTTPS et le mécanisme d’association du serveur.
Ne pas publier les secrets ni la base dans Git. Aucun serveur ou compte T3 n’est
requis pour cette connexion directe. Le relais optionnel dans `infra/relay` reste
une infrastructure distincte à déployer et configurer toi-même si tu en as besoin.
Les variables optionnelles de ton infrastructure sont présentées dans `.env.example`.

## Documentation et skills

- [Guide utilisateur](docs/user/)
- [Développement](docs/operations/development.md)
- [Instructions des agents](AGENTS.md)
- [Skills du projet](.agents/skills/)
- [README original](docs/UPSTREAM-README.md)

Code Forge conserve sa [licence MIT](LICENSE), ainsi que la
[licence MIT de T3 Tools](LICENSE-T3) et les licences tierces importées.

## Équipe d’agents et modèles locaux

Une seule fois, dans **Settings → Providers → Agent team**, associer un modèle
à chaque catégorie :

- **Simple tasks** : Mistral pour les petites tâches bien délimitées.
- **Complex tasks** : Claude pour l’architecture, les bugs difficiles ou les revues.
- **Local tasks** : un modèle LM Studio, par exemple Qwen.

Le modèle choisi dans la conversation reste le coordinateur. Une fois les routes
configurées, il répartit automatiquement le travail à partir de ta demande
habituelle : tu n’as pas besoin d’écrire « utilise mon équipe » ni de nommer les
modèles dans chaque message. Il peut utiliser Qwen pour une exploration locale
bien délimitée, Mistral pour des modifications simples et Claude pour les parties
complexes, puis réunir et vérifier les résultats.

Le coordinateur choisit les sous-tâches et leur catégorie ; il ne lance pas tous
les modèles systématiquement. Une route désactivée n’est pas utilisée, et une
consigne explicite de travailler seul ou avec un fournisseur précis reste
prioritaire. Les réglages s’appliquent aux conversations de cet environnement,
y compris celles pilotées à distance. Les agents enfants ne délèguent pas à leur
tour. Cette répartition repose sur le comportement du coordinateur : elle ne
constitue pas un ordonnanceur déterministe indépendant du modèle.

Pour Qwen, démarrer le serveur local dans LM Studio sur le port **1234**, puis
ajouter **LM Studio (local models)** dans **Add provider**. OpenCode 2 est fourni
comme dépendance de développement et découvre les modèles exposés par LM Studio.
Actualiser les fournisseurs, puis choisir le modèle `lmstudio/…` dans **Local
tasks**. `pnpm lmstudio:models` affiche l’inventaire OpenCode, dont les modèles
préfixés par `lmstudio/`. Dans une
installation desktop distribuée séparément, OpenCode 2 doit aussi être disponible
sur la machine qui exécute le serveur. Un autre port ou une autre machine se
configure dans les paramètres LM Studio d’OpenCode.

Une route fixe le fournisseur, le modèle et ses options : un modèle indisponible
ou désactivé pour le projet produit une erreur, sans repli vers le cloud. Le nom
« Local tasks » désigne le modèle choisi ; sélectionner un modèle cloud dans cette
catégorie l’enverrait à ce fournisseur. La conversation du coordinateur reste chez
son propre fournisseur : utiliser Qwen pour un enfant ne rend pas une conversation
Sol intégralement locale.

Exemple de demande normale : « Ajoute l’import de fichiers CSV, gère les erreurs
et vérifie que les imports simultanés ne créent pas de doublons. » Le coordinateur
organise lui-même l’exploration, l’implémentation et la revue selon les routes
configurées.

La connexion native des comptes et le serveur LM Studio doivent être disponibles
pour les utiliser réellement. La délégation passe par les mêmes permissions,
conversations enfants, retours de résultats et mécanismes d’annulation que les
agents existants.
