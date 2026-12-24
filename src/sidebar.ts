import type { StarlightUserConfig } from '@astrojs/starlight/types';

export const sidebar = [
  {
    "label": "Home",
    "items": [
      {
        "label": "SlideWorks documentation",
        "link": "/"
      }
    ]
  },
  {
    "label": "Get started",
    "items": [
      {
        "label": "What is SlideWorks",
        "link": "/start/overview/"
      },
      {
        "label": "Quick start: Docker",
        "link": "/start/quickstart/"
      },
      {
        "label": "Install for production",
        "link": "/start/production/"
      },
      {
        "label": "Run more than one instance",
        "link": "/start/scaling/"
      },
      {
        "label": "Configuration reference",
        "link": "/start/configuration/"
      },
      {
        "label": "Translation models",
        "link": "/start/translation-models/"
      },
      {
        "label": "Sign-in and approvals",
        "link": "/start/sign-in/"
      }
    ]
  },
  {
    "label": "Using the app",
    "items": [
      {
        "label": "Deck library",
        "link": "/ui/library/"
      },
      {
        "label": "Playbooks",
        "link": "/ui/playbooks/"
      },
      {
        "label": "Pages",
        "link": "/ui/pages/"
      },
      {
        "label": "Deck page",
        "link": "/ui/deck/"
      },
      {
        "label": "Sharing",
        "link": "/ui/sharing/"
      },
      {
        "label": "Presenting",
        "link": "/ui/presenting/"
      },
      {
        "label": "Presenter view and phone remote",
        "link": "/ui/presenter-view/"
      },
      {
        "label": "Audience join",
        "link": "/ui/audience-join/"
      },
      {
        "label": "Live subtitles",
        "link": "/ui/subtitles/"
      },
      {
        "label": "Slide translations",
        "link": "/ui/translations/"
      },
      {
        "label": "Polls",
        "link": "/ui/polls/"
      },
      {
        "label": "Word cloud and open text",
        "link": "/ui/word-cloud-open-text/"
      },
      {
        "label": "Q&A and reactions",
        "link": "/ui/qa-reactions/"
      }
    ]
  },
  {
    "label": "Agents and MCP",
    "items": [
      {
        "label": "Connect an agent",
        "link": "/agents/connect/"
      },
      {
        "label": "Tool reference",
        "link": "/agents/tools/"
      },
      {
        "label": "Checking a deck",
        "link": "/agents/checks/"
      },
      {
        "label": "Importing a deck",
        "link": "/agents/import/"
      },
      {
        "label": "Building blocks",
        "link": "/agents/blocks/"
      },
      {
        "label": "Templates and palettes",
        "link": "/agents/templates/"
      },
      {
        "label": "Custom templates",
        "link": "/agents/custom-templates/"
      }
    ]
  },
  {
    "label": "Reference",
    "items": [
      {
        "label": "Glossary",
        "link": "/reference/glossary/"
      },
      {
        "label": "Release notes",
        "link": "/reference/releases/"
      }
    ]
  }
] satisfies StarlightUserConfig['sidebar'];
