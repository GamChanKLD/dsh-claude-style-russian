<div align="center">

# dsh-claude-style-russian

**Тема для DeepSeek Harness, повторяющая внешний вид и поведение Claude Code Desktop.**

> **Ваш следующий Claude Code Desktop не обязан быть Claude Code.**

[![Русский](https://img.shields.io/badge/lang-Русский-red.svg)](README.md)
[![English](https://img.shields.io/badge/lang-English-blue.svg)](README.en.md)
[![中文](https://img.shields.io/badge/lang-%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-green.svg)](https://github.com/Nwflower/dsh-claude-style#readme)
[![GitHub stars](https://img.shields.io/github/stars/GamChanKLD/dsh-claude-style-russian?style=flat&label=%E2%98%85&color=08C)](https://github.com/GamChanKLD/dsh-claude-style-russian)

</div>

Русская версия темы [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style) для DeepSeek Harness. Исходный проект, дизайн и код принадлежат Nwflower; форк распространяется под той же лицензией MIT.

Что изменилось в форке:

- Inter и Noto Serif дополнены кириллическими начертаниями — русский текст сохраняет начертание темы и не уходит в CJK-фолбэк;
- README переведён на русский;
- пакет называется `dsh-claude-style-russian` и использует собственные маршруты и каталог данных `$DSH_HOME/dsh-claude-style-russian/`.
- в выборе маскота есть режим «Кит и краб»: Deepy стоит справа, оранжевый Clawd — слева. Удерживайте краба 0,6 с — кит перепрыгнет через карточку и раздавит его; после этого краб некоторое время хромает с пластырем, а затем выздоравливает. Если держать дальше, к 1,4 с краб разозлится, вскочит, набросится на кита и изобьёт его.

## Превью

В настройках плагина на вкладке «Стиль темы» переключаются стили Claude и DeepSeek, светлое и тёмное оформление следует системе. В настройках внешнего вида есть шесть готовых палитр — Claude, DeepSeek, «Пергамент», «Лес», «Сумерки» и «Шиповник»; их можно править, а свои схемы — создавать, копировать, переименовывать и удалять.

### Claude

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/claude-home-light.png" alt="Главная страница в стиле Claude, светлая тема" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/claude-home-dark.png" alt="Главная страница в стиле Claude, тёмная тема" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/claude-conversation-light.png" alt="Диалог в стиле Claude, светлая тема" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/claude-conversation-dark.png" alt="Диалог в стиле Claude, тёмная тема" /></td>
  </tr>
</table>

> Главная страница (сверху), диалог (снизу); светлая тема слева, тёмная справа.

### DeepSeek

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-home-light.png" alt="Главная страница в стиле DeepSeek, светлая тема" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-home-dark.png" alt="Главная страница в стиле DeepSeek, тёмная тема" /></td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-conversation-light.png" alt="Диалог в стиле DeepSeek, светлая тема" /></td>
    <td align="center" width="50%"><img src="docs/screenshots/deepseek-conversation-dark.png" alt="Диалог в стиле DeepSeek, тёмная тема" /></td>
  </tr>
</table>

> Над полем ввода стоит пиксельный китёнок Deepy — восемь состояний:

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/gifs/idle.gif" width="120" alt="Простой" /><br />Простой</td>
    <td align="center" width="25%"><img src="docs/gifs/thinking.gif" width="120" alt="Думает" /><br />Думает</td>
    <td align="center" width="25%"><img src="docs/gifs/typing.gif" width="120" alt="Пишет ответ, вызывает инструменты" /><br />Пишет ответ, вызывает инструменты</td>
    <td align="center" width="25%"><img src="docs/gifs/conducting.gif" width="120" alt="Управляет субагентами" /><br />Управляет субагентами</td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="docs/gifs/notification.gif" width="120" alt="Ждёт вас" /><br />Ждёт вас</td>
    <td align="center" width="25%"><img src="docs/gifs/error.gif" width="120" alt="Ошибка" /><br />Ошибка</td>
    <td align="center" width="25%"><img src="docs/gifs/happy.gif" width="120" alt="Готово" /><br />Готово</td>
    <td align="center" width="25%"><img src="docs/gifs/sleeping.gif" width="120" alt="Спит" /><br />Спит</td>
  </tr>
</table>

## Установка

Пакета в npm пока нет — установите тему из ветки `dist` этого репозитория:

```bash
dsh plugin --profile web add GamChanKLD/dsh-claude-style-russian#dist
```

Одновременно включайте только одну тему. Нужен dsh ≥ 0.2.2-rc.3 (проверено на 0.3.0-rc.2); после установки перезапустите DeepSeek Harness.

Оригинальную версию по-прежнему можно поставить из [магазина плагинов](https://github.com/dsh-market/dsh-market) или Skin Center от dsh-web-all — см. [Nwflower/dsh-claude-style](https://github.com/Nwflower/dsh-claude-style).

## Шрифты

Inter, Noto Serif, JetBrains Mono и пиксельный Poxiao поставляются в пакете под лицензией SIL OFL 1.1. В этом форке в Inter и Noto Serif добавлены кириллические начертания, так что русский текст набран тем же шрифтом, что и латиница.

> Anthropic Sans, Anthropic Serif и Anthropic Mono не выпущены публично; репозиторий предлагает только [копии](https://github.com/Nwflower/dsh-claude-style/tree/master/packages/assets/src/fonts/anthropic) для личного изучения.

Чтобы включить их, установите `.ttf` в систему или положите файлы в `$DSH_HOME/dsh-claude-style-russian/fonts/` и обновите страницу.

## Документация

| Документ | Содержание |
| --- | --- |
| [Архитектура](docs/ARCHITECTURE.md) | Устройство репозитория, границы движка и двух половин, межмодульные инварианты |
| [Токены дизайна](docs/STYLE.md) | Палитра, шрифты, формы, анимация и правила слоёв |
| [Архитектурные решения](docs/adr/README.md) | По странице на направление: контекст, решение, последствия и условия пересмотра |
| [Журнал изменений](docs/CHANGELOG.md) | История версий |
| [Участие в разработке](CONTRIBUTING.md) | Как присылать изменения и формат описания изменений |

## Лицензия

Если не указано иное, репозиторий распространяется под лицензией MIT (см. [LICENSE](LICENSE)).

Движок рендеринга «Sodium» распространяется под [PolyForm Shield License 1.0.0](packages/client/src/features/sodium/LICENSE). Уведомления о стороннем коде и ресурсах — в [THIRD_PARTY_NOTICES.md](docs/THIRD_PARTY_NOTICES.md).

## Благодарности

- «Sodium» назван в честь мода оптимизации рендеринга [Sodium](https://github.com/CaffeineMC/sodium) для Minecraft; этот плагин с ним не связан.
- Навигация по сообщениям вдохновлена [dsh-plugin-msg-nav](https://github.com/SherUnlocked-4869/dsh-plugin-msg-nav) от SherUnlocked-4869 (MIT).
- Кадры анимации пиксельного китёнка Deepy взяты из темы, нарисованной calmly-eating-bugs ([@wp3171216237](https://github.com/wp3171216237)), и публикуются с разрешения автора; GIF-файлы всех 20 анимаций — в [docs/gifs/](docs/gifs/).
- Пиксельные эмодзи «китодевочки» пришли из issue #224.
- Усиленные анимации области диалога переделаны из [dsh-chat-ux](https://github.com/alm-allen/dsh-chat-ux) (MIT).
- Clawd — персонаж Anthropic; его кадры не покрыты лицензией MIT (см. [LICENSE](LICENSE)). Плагин — неофициальная любительская работа, не связанная с Anthropic.

## Дружественные проекты

> Хотите импортировать историю сессий Claude Code / Codex в DSH и продолжить разговор? Попробуйте другой плагин автора — [Nwflower/dsh-chat-import](https://github.com/Nwflower/dsh-chat-import).

## История звёзд

[![Star History Chart](https://api.star-history.com/svg?repos=GamChanKLD/dsh-claude-style-russian&type=Date)](https://star-history.com/#GamChanKLD/dsh-claude-style-russian&Date)
