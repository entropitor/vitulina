export const SKILL = `# vitulina manual

\`vitulina\` starts a project's dev servers on free ports and runs a reverse
proxy on port 4000 that routes requests to them by hostname. Each jj
workspace gets its own environment, so several copies of a project can run
side by side.

## Concepts

- Project config: \`.vitulina.yaml\` in the project root lists the servers:
  \`project_name\`, then \`servers\` with \`name\`, \`command\` and optional
  \`ui: true\`.
- A project can span several repos, each with its own \`.vitulina.yaml\`
  sharing the same \`project_name\`. Commands only see the servers in the
  nearest \`.vitulina.yaml\`: \`up\` only starts this repo's servers, and
  \`ps\`, \`logs\` and \`down\` only cover them unless you pass \`-A\`.
- Global config: \`~/.config/vitulina/config.yaml\` lists \`projects\` with
  \`name\`, \`domain_suffix\` and optional \`upstream_proxy_domain\`.
- Environment: the current jj workspace name, or \`default\` outside one.
  Override with \`--env <name>\`.
- Hostname: \`<server>.<env>.<domain_suffix>\`, reached through the proxy at
  \`http://<hostname>:4000\`. Unknown hosts go to \`upstream_proxy_domain\`.
- Servers get \`PORT\`, \`VITULINA_ENV\` and \`VITULINA_PROXY_PORT\` in their
  environment. A server command must listen on \`$PORT\`.

## Start, inspect, stop

\`\`\`sh
vitulina up -d                # start the proxy (if needed) and all servers in the background
vitulina up -d api            # start only "api"
vitulina ps --json            # what runs: port, pid, url, hostname, log paths
vitulina logs api | tail -50  # print logs once
vitulina down                 # stop this project's servers in this env
\`\`\`

- Always pass \`-d\` to \`up\`. Without it, \`up\` streams logs and never exits.
- Never use \`logs -f\`: it follows forever. Print once and filter with
  \`tail\` or \`grep\`, or read the \`stdout\`/\`stderr\` paths from \`ps --json\`.
- \`up\` skips servers that already run, so it is safe to repeat.
- \`up\` with \`ui: true\` servers waits for their port, then opens a browser.
- Stop only what you started. Other environments may belong to people or
  other agents.

## Make requests

\`\`\`sh
curl http://api.default.myproject.localhost:4000/health
curl -H "Host: api.default.myproject.localhost" http://localhost:4000/health
curl http://localhost:<port>/health   # direct, port from ps --json
\`\`\`

Prefer the \`url\` from \`vitulina ps --json\` over building hostnames yourself.
A server from another repo (e.g. an API this repo calls) only shows up with
\`vitulina ps -A --json\`; start it from that repo with \`vitulina up -d\`.

## Targeting

\`ps\`, \`logs\` and \`down\` share these flags:

- (none): current project and env, only servers from this repo's
  \`.vitulina.yaml\`
- \`--env <name>\`: another env of the current project
- \`-A\`, \`--all-servers\`: every running server of the project/env, including
  servers from the project's other repos that are not in the local file
- \`-p\`, \`--project <name>\`: that project, all envs and servers, no config needed
- \`-a\`, \`--all\`: everything across projects and envs
- positional \`<server>...\`: only those servers

## Proxy

You don't need to start the proxy: \`vitulina up\` starts it automatically
when it isn't running. Only use \`vitulina proxy start|stop|logs\` to manage it
by hand, e.g. \`vitulina proxy logs\` when requests through port 4000 fail.
Its PAC file is at \`http://localhost:4000/proxy.pac\`.

Use \`vitulina <command> --help\` for exact arguments.
`;
