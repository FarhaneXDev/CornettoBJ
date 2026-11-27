# next-tailwind-starter

Base des nouveaux projets web. Générée depuis `create-next-app@16.4.6` avec :
JavaScript (pas de TypeScript), ESLint, Tailwind CSS 4 via Turbopack,
**pas de dossier `src/`**, App Router, React Compiler, Cache Components et
alias `@/*` → `./*`. Le feedback anonymisé des agents est désactivé
(`experimental.agentFeedback: false`) et aucun `AGENTS.md` n'est inclus.

Dépendances déjà présentes dans le store pnpm (v12.23.0) : l'installation
d'un nouveau projet se fait en `--offline`, sans retéléchargement.

```bash
new-web mon-site ~/projets
cd ~/projets/mon-site && pnpm dev
```

Ne jamais mettre à jour pnpm (le `packageManager` est épinglé à 12.23.0).
