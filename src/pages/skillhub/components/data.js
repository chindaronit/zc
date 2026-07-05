const hubSkills = [
    {
        id: "web-search",
        title: "Web Search",
        description:
            "Search the web using configurable providers and return structured search results. Connect OpenAI models by configuring your API key and model preferences. Connect OpenAI models by configuring your API key and model preferences.",
        version: "1.2.0",
        author: "Zeroclaw",
        updated: "2 days ago",
        installed: false,
    },

    {
        id: "openai",
        title: "OpenAI",
        description:
            "Connect OpenAI models by configuring your API key and model preferences.",
        version: "2.0.1",
        author: "Zeroclaw",
        updated: "Yesterday",
        installed: true,
    },

    {
        id: "claude",
        title: "Claude",
        description:
            "Use Anthropic Claude models for reasoning, coding and document analysis.",
        version: "1.4.2",
        author: "Zeroclaw",
        updated: "Today",
        installed: false,
    },

    {
        id: "gemini",
        title: "Gemini",
        description:
            "Integrate Google's Gemini models for multimodal and conversational AI tasks.",
        version: "1.1.0",
        author: "Google",
        updated: "3 days ago",
        installed: false,
    },

    {
        id: "groq",
        title: "Groq",
        description:
            "Run ultra-fast inference using Groq's hosted language models.",
        version: "1.0.0",
        author: "Groq",
        updated: "5 days ago",
        installed: false,
    },

    {
        id: "ollama",
        title: "Ollama",
        description:
            "Connect to locally running Ollama models for completely offline inference.",
        version: "2.1.3",
        author: "Ollama",
        updated: "Yesterday",
        installed: true,
    },

    {
        id: "filesystem",
        title: "Filesystem",
        description:
            "Read and write files from configured local directories with proper permissions.",
        version: "1.5.0",
        author: "Zeroclaw",
        updated: "1 week ago",
        installed: true,
    },

    {
        id: "github",
        title: "GitHub",
        description:
            "Manage repositories, issues, pull requests and workflows directly from Zeroclaw.",
        version: "2.3.1",
        author: "GitHub",
        updated: "Yesterday",
        installed: true,
    },

    {
        id: "slack",
        title: "Slack",
        description:
            "Send messages, read channels and automate Slack workspaces.",
        version: "1.2.0",
        author: "Slack",
        updated: "4 days ago",
        installed: false,
    },

    {
        id: "gmail",
        title: "Gmail",
        description:
            "Read, compose and organize Gmail messages using your Google account.",
        version: "2.0.0",
        author: "Google",
        updated: "Today",
        installed: false,
    },

    {
        id: "calendar",
        title: "Google Calendar",
        description:
            "Create, update and manage calendar events and reminders.",
        version: "1.7.2",
        author: "Google",
        updated: "Yesterday",
        installed: false,
    },

    {
        id: "weather",
        title: "Weather",
        description:
            "Fetch real-time weather forecasts and severe weather alerts.",
        version: "1.3.0",
        author: "Community",
        updated: "2 weeks ago",
        installed: false,
    },

    {
        id: "news",
        title: "News",
        description:
            "Retrieve trending news articles from multiple trusted news providers.",
        version: "1.0.8",
        author: "Community",
        updated: "Today",
        installed: false,
    },

    {
        id: "terminal",
        title: "Terminal",
        description:
            "Execute shell commands securely with configurable permissions.",
        version: "2.4.0",
        author: "Zeroclaw",
        updated: "Yesterday",
        installed: true,
    },

    {
        id: "memory",
        title: "Long-Term Memory",
        description:
            "Store, search and retrieve persistent memory using vector databases.",
        version: "1.6.0",
        author: "Zeroclaw",
        updated: "3 days ago",
        installed: true,
    },

    {
        id: "rag",
        title: "RAG Search",
        description:
            "Perform semantic document retrieval across indexed knowledge sources.",
        version: "1.8.0",
        author: "Zeroclaw",
        updated: "Yesterday",
        installed: false,
    },
];

export const getHubSkills = () => hubSkills;

export const getLocalSkills = () =>
    hubSkills.filter(skill => skill.installed);