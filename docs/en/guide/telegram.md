# Telegram notifications

TaskFlow posts a project's notifications to a Telegram group: assignments, completed and overdue tasks, sprints starting and ending. If the group has **Topics** turned on, each member can get their notifications in their own topic.

You **do not need to create a bot**: the whole system shares the bot <BotName />. Add it to your group and connect.

## Connect the group to the project

*For Project Managers.*

1. Create a Telegram group for the project, or use an existing one.
2. Want a topic per person? Open the group settings and turn on **Topics** (group admins only). Do this **before** connecting — see the note below.
3. Add the bot to the group: **Add members** → search for <BotName />.
4. In TaskFlow, open **Create new project** or **Edit project** and click **Connect automatically** in the Telegram section.
5. Copy the command, like `/link@bot_name ABCD2345`, and send it in the group within 10 minutes. The bot answers “✅ Connected” and the Chat ID is filled in. Click **Save**.

::: warning Turned Topics on after connecting?
Turning on Topics upgrades a basic group to a *supergroup*, and Telegram gives it a new Chat ID. Click **Connect automatically** again.
:::

::: details Why send a command in the group?
Telegram only tells a bot a group's Chat ID through the messages the bot receives. The one-time code in `/link` lets TaskFlow find your group — nobody can see or claim a group they are not in. In its default privacy mode the bot only receives commands addressed to it (like `/link@bot_name`), not the group's other messages.
:::

## A topic for each person

*For members, optional.*

1. In a group with Topics, create a topic for yourself (or ask a group admin to).
2. In TaskFlow, open the project's **Kanban** board → **Members**. On your row, next to Topic ID, click **Get automatically**.
3. Send the command shown **inside that topic**. Your notifications now go to it.

## No notifications?

- Is the bot still in the group, and may members send messages?
- Just turned Topics on? The Chat ID changed — connect the group again.
- Codes expire after 10 minutes; click again for a new one.
- Sent the command in the wrong place (a private chat with the bot, or outside your topic)? The bot says so; send **the same code** again in the right place.
- Telegram allows a bot about 20 messages a minute in one group, so during a burst of changes messages may arrive late.

## For system administrators

Done **once** for the whole system, when installing TaskFlow on your server.

### Create the bot

1. In Telegram, open a chat with [@BotFather](https://t.me/BotFather) — Telegram's official account for creating bots (it has a blue check mark).
2. Send `/newbot`. BotFather asks for a display name (e.g. `TaskFlow Notify`), then a username.
3. The username must end in `bot` (e.g. `taskflow_notify_bot`) and be 5–32 Latin letters, digits or underscores. It **cannot be changed** later.
4. BotFather replies with the bot's **token**. Treat it like a password: anyone with it can control the bot. If it leaks, use `/token` in BotFather to generate a new one.
5. On the server, put the token in `TELEGRAM_BOT_TOKEN` in the `.env` file (the API and the notify worker share it), then run `docker compose up -d`.

::: tip
- Keep the bot's default **privacy mode** (on): it is all TaskFlow needs.
- **Do not set a webhook** for the bot: Telegram refuses `getUpdates` while a webhook is set, and Connect automatically will report an error.
:::

### Find the Chat ID by hand

To check by hand:

1. Send the bot a command in the group, e.g. `/start@bot_name`.
2. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` (with the bot's token for `<TOKEN>`) and look for `"chat":{"id":…}` — that number is the group's Chat ID. A message in a topic also has `message_thread_id`: the Topic ID.

TaskFlow reads `getUpdates` too, so messages it has already read no longer show up there.

## Official Telegram documentation

- [Bot features: BotFather, privacy mode](https://core.telegram.org/bots/features#botfather)
- [From BotFather to “Hello World”](https://core.telegram.org/bots/tutorial)
- [Bot API: getUpdates, sendMessage](https://core.telegram.org/bots/api#getupdates)
- [Topics in groups](https://telegram.org/blog/topics-in-groups-collectible-usernames)
