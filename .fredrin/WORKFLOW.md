# Working in this repository from Fredrin

This repository is governed by Vinaya. Fredrin runs the ticket; Vinaya decides how
the work is done and what counts as done. Where the two disagree, Vinaya wins.

Every Vinaya command below runs as:

    npx -y -p @attalabs/vinaya@0.47.0 vinaya <command>

## Before you start

1. Read `AGENTS.md`.
2. Load your role's doctrine and follow it as your operating instructions:
   `npx -y -p @attalabs/vinaya@0.47.0 vinaya doctrine --role <role> --print`.
   Each workflow step names its role: planner, plan-reviewer, developer or reviewer.
3. The ticket names a GitHub task Issue. That Issue holds the frozen brief. Build to
   the brief, never to the ticket text alone. A ticket with no task Issue is not
   dispatchable: block it and say so.

## Rules that do not bend

- Never commit or push with `--no-verify`. The git hooks in `.vinaya/hooks` are the
  gate; if one refuses, fix the cause.
- Work on the branch named in the brief (`task/<tranche>/<n>`), never on `main`.
- Never review your own work: the reviewer step runs in its own session and reads
  only the brief and the diff.
- Never merge.

## Shipping

Open the pull request yourself with `gh pr create`, using the title and body form
the developer doctrine defines (PR body: canonical form), then run
`./.fredrin/fredrin ticket finish` — it reuses your open pull request.
