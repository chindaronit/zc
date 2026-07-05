export const DEFAULT_TOML = `# Zeroclaw configuration file
# Learn more: https://docs.zeroclaw.dev/config

[server]
host = "127.0.0.1"
port = 8000
log_level = "info"
data_dir = "~/.zeroclaw"

[gateway]
enabled = true
port = 42617
web_dist_dir = "/home/chinda/.local/share/zeroclaw/web/dist"

[providers.default]
api_key = "sk-*******************"
api_url = "https://api.openai.com/v1"
default_model = "gpt-4o-mini"

[tools]
enabled = true
timeout = 60

[features]
memory = true
analytics = false
`;

export const PROVIDERS = [
  {
    id: 1,
    key: "provider1",
    section: "providers.default",
    title: "Provider 1",
    description: "Primary provider configuration.",
  },
  {
    id: 2,
    key: "provider2",
    section: "providers.provider2",
    title: "Provider 2",
    description: "Secondary provider configuration.",
  },
  {
    id: 3,
    key: "provider3",
    section: "providers.provider3",
    title: "Provider 3",
    description: "Tertiary provider configuration.",
  },
];