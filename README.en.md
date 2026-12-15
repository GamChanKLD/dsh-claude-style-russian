<div align="center">

# dsh-claude-style-russian

**A theme plugin that brings the look and feel of Claude Code Desktop to DeepSeek Harness.**

> **Your next Claude Code Desktop doesn't have to be Claude Code.**

[![Русский](https://img.shields.io/badge/lang-Русский-red.svg)](README.md)
[![English](https://img.shields.io/badge/lang-English-blue.svg)](README.en.md)
[![中文](https://img.shields.io/badge/lang-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-green.svg)](https://github.com/Nwflower/dsh-claude-style#readme)
[![GitHub stars](https://img.shields.io/github/stars/GamChanKLD/dsh-claude-style-russian?style=flat&label=%E2%98%85&color=08C)](https://github.com/GamChanKLD/dsh-claude-style-russian)

</div>

The Russian fork of the [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) theme for DeepSeek Harness. The original project, its design and code belong to Nwflower; the fork stays under the same MIT license.

What the fork changes:

- Inter and Noto Serif gain Cyrillic cuts, so Russian text keeps the theme's own face instead of falling back to a CJK face;
- the README is in Russian;
- the package is named `dsh-claude-style-russian` and uses its own routes and data directory, `$DSH_HOME/dsh-claude-style-russian/`.
- the mascot picker gains a "Whale & crab" duo: Deepy stands on the right and the orange Clawd on the left. Hold the crab for 0.6 s and the whale leaps across the card to flatten it; the crab then limps around bandaged for a while before it heals. Keep holding and, by 1.4 s, the crab gets furious, leaps at Deepy and beats him.

## Preview

Switch between Claude and DeepSeek styles under Theme style in plugin settings; light and dark modes follow the system. Appearance includes six built-in color presets — Claude, DeepSeek, Parchment, Forest, Dusk and Rose — and lets you edit presets or create, duplicate, rename and delete custom color schemes.

### Claude

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/claude-home-light.png" alt="Claude style, Code home (light)" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/claude-home-dark.png" alt="Claude style, Code home (dark)" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/claude-conversation-light.png" alt="Claude style, conversation view (light)" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/claude-conversation-dark.png" alt="Claude style, conversation view (dark)" /></td>
  </tr>
</table>

> Code home above, conversation view below; light on the left, dark on the right.

### DeepSeek

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-home-light.png" alt="DeepSeek style, Code home (light)" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-home-dark.png" alt="DeepSeek style, Code home (dark)" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-conversation-light.png" alt="DeepSeek style, conversation view (light)" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-conversation-dark.png" alt="DeepSeek style, conversation view (dark)" /></td>
  </tr>
</table>

> Deepy the pixel whale stands on the input box across eight states:

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/gifs/idle.gif" width="120" alt="Idle" /><br />Idle</td>
    <td align="center" width="25%"><img src="docs/gifs/thinking.gif" width="120" alt="Thinking" /><br />Thinking</td>
    <td align="center" width="25%"><img src="docs/gifs/typing.gif" width="120" alt="Answering and calling tools" /><br />Answering and calling tools</td>
    <td align="center" width="25%"><img src="docs/gifs/conducting.gif" width="120" alt="Conducting subagents" /><br />Conducting subagents</td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="docs/gifs/notification.gif" width="120" alt="Waiting on you" /><br />Waiting on you</td>
    <td align="center" width="25%"><img src="docs/gifs/error.gif" width="120" alt="Failed" /><br />Failed</td>
    <td align="center" width="25%"><img src="docs/gifs/happy.gif" width="120" alt="Finished" /><br />Finished</td>
    <td align="center" width="25%"><img src="docs/gifs/sleeping.gif" width="120" alt="Asleep" /><br />Asleep</td>
  </tr>
</table>

## Installation

The package is not on npm yet; install the theme from the `dist` branch of this repository:

```bash
dsh plugin --profile web add GamChanKLD/dsh-claude-style-russian#dist
```

Enable one theme at a time. dsh ≥ 0.2.2-rc.3 is required (verified on 0.3.0-rc.2), and DeepSeek Harness needs a restart after installing.

The original version remains available from the [plugin market](https://github.com/dsh-market/dsh-market) or the Skin Center of dsh-web-all — see [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style).

## Fonts

Inter, Noto Serif, JetBrains Mono and the Poxiao pixel subset ship with the package under the SIL OFL 1.1. This fork adds Cyrillic cuts to Inter and Noto Serif, so Russian text is set in the same face as Latin.

> Anthropic Sans, Anthropic Serif and Anthropic Mono have no public release; this repository only offers personal-study [copies](https://github.com/Nwflower/dsh-claude-style/tree/master/packages/assets/src/fonts/anthropic).

To enable them, install the `.ttf` files on your system, or copy them into `$DSH_HOME/dsh-claude-style-russian/fonts/` and reload the page.

## Documentation

| Document | Contents |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Repository layout, engine and half boundaries, cross-module invariants |
| [Design tokens](docs/STYLE.md) | Palette, typography, shape, motion and layer rules |
| [Architecture decisions](docs/adr/README.md) | One page per direction: background, decision, consequences, revisiting conditions |
| [Changelog](docs/CHANGELOG.md) | Version history |
| [Contributing](CONTRIBUTING.md) | Contribution flow and change-fragment format |

## License

Except where otherwise stated, this repository is licensed under MIT (see [LICENSE](LICENSE)).

The Sodium rendering engine is licensed under the [PolyForm Shield License 1.0.0](packages/client/src/features/sodium/LICENSE). Third-party code and asset notices are listed in [THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md).

## Acknowledgements

- "Sodium" (钠) is named after Minecraft's [Sodium](https://github.com/CaffeineMC/sodium) rendering mod; this plugin is not affiliated with it.
- The message navigator follows SherUnlocked-4869's [dsh-plugin-msg-nav](https://github.com/SherUnlocked-4869/dsh-plugin-msg-nav) (MIT).
- The animation frames of Deepy the pixel whale come from the Deepy whale theme pack drawn by calmly-eating-bugs ([@wp3171216237](https://github.com/wp3171216237)), and ship with the plugin by the author's permission; GIFs of all 20 animations are in [docs/gifs/](docs/gifs/).
- The whale girl pixel emoji set came with issue #224.
- The enhanced animations in the conversation area are modified from [dsh-chat-ux](https://github.com/alm-allen/dsh-chat-ux) (MIT).
- Clawd is a character of Anthropic. Its frames are not covered by the MIT license (see [LICENSE](LICENSE)). This plugin is an unofficial fan work, not affiliated with or endorsed by Anthropic.

## Related projects

> Want to import your Claude Code / Codex session history into DSH and keep the conversation going? Try the author's companion plugin [Nwflower/dsh-chat-import](https://github.com/Nwflower/dsh-chat-import).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=GamChanKLD/dsh-claude-style-russian&type=Date)](https://star-history.com/#GamChanKLD/dsh-claude-style-russian&Date)
