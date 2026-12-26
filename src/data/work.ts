import type { CSSProperties } from "react";
import type { PictureName } from "@/components/picture";

export type Work = {
  id: string;
  name: string;
  /** What it is, on the badge before the name. */
  label: string;
  /** One line on the card. */
  short: string;
  /** The full text, when the card is opened. */
  text: string;
  /** Light behind the open project. */
  color: string;
  /** The card's picture: a background, a picture that fills it, pictures on top. Units cqw / cqh = 1% of that area. */
  back?: string;
  cover?: { pic: PictureName; at?: string };
  floats?: { pic: PictureName; style: CSSProperties }[];
  /** Pictures shown when the card is opened, in order. */
  pics: PictureName[];
};

export type Deck = {
  id: string;
  name: string;
  /** Under the name on its button. Without it: the number of projects. */
  note?: string;
  color: string;
  works: Work[];
};

/** To add a project: put its pictures in pictures/, run scripts/pictures.py, add an entry here. */
export const decks: Deck[] = [
  {
    id: "games",
    name: "Games",
    color: "#c47a3a",
    works: [
      {
        id: "arcane",
        name: "Arcane Tidy",
        label: "3D game for PC",
        short: "Clean up a magic shop with spells.",
        text: "A magic shop left in a mess. Cast spells and put everything back on its shelf, alone or with a friend.",
        color: "#9e7280",
        cover: { pic: "arcane1" },
        pics: ["arcane1", "arcane4", "arcane6", "arcane2", "arcane3", "arcane5", "arcane7"],
      },
      {
        id: "nona",
        name: "Nona Spa",
        label: "3D game for PC",
        short: "Run a spa across ten places.",
        text: "Run a spa across ten places and fifty days. Fully in Arabic.",
        color: "#f29c69",
        cover: { pic: "nona1", at: "44% 50%" },
        pics: ["nona1", "nona2", "nona3", "nona4"],
      },
      {
        id: "falafel",
        name: "Falafel Stall",
        label: "iPhone game",
        short: "From one stall in Jerusalem to Jaffa.",
        text: "Start with one stall in Jerusalem, then open in Nablus, Hebron and Jaffa.",
        color: "#9e6645",
        back: "linear-gradient(165deg,#f0a13a,#c4532a 55%,#5b1f2e)",
        floats: [
          { pic: "fal_map", style: { height: "76%", left: "4%", top: "16%", borderRadius: "20px" } },
          { pic: "fal_jaffa", style: { height: "76%", right: "4%", top: "16%", borderRadius: "20px" } },
          { pic: "fal_kitchen", style: { height: "92%", left: "50%", top: "8%", transform: "translateX(-50%)", borderRadius: "22px" } },
        ],
        pics: ["fal_kitchen", "fal_jaffa", "fal_map", "fal_chefs", "fal_chest", "fal_rush", "fal_season", "falafel"],
      },
      {
        id: "games",
        name: "Night Games",
        label: "Discord game",
        short: "Uno, Tarneeb and Trix with friends.",
        text: "Uno, Tarneeb, Trix, Baloot and Spades, played together inside Discord.",
        color: "#655e9e",
        cover: { pic: "ng_uno", at: "22% 80%" },
        pics: ["ng_uno", "ng_tarneeb", "ng_trix", "ng_library"],
      },
      {
        id: "sgv",
        name: "Seen Jeem",
        label: "Online game",
        short: "Guess the secret word, yes or no.",
        text: "Guess the secret word with yes or no questions, each player on their own phone.",
        color: "#4d649e",
        back: "radial-gradient(110% 90% at 50% 0%,#4a3fb8,#17133f 60%,#0a0820)",
        floats: [
          { pic: "sgv4", style: { height: "74%", left: "5%", top: "15%", borderRadius: "18px" } },
          { pic: "sgv2", style: { height: "74%", right: "5%", top: "15%", borderRadius: "18px" } },
          { pic: "sgv3", style: { height: "88%", left: "50%", top: "8%", transform: "translateX(-50%)", borderRadius: "20px" } },
        ],
        pics: ["sgv3", "sgv2", "sgv4"],
      },
    ],
  },
  {
    id: "bots",
    name: "Discord bots",
    color: "#5865f2",
    works: [
      {
        id: "system",
        name: "Night System",
        label: "Discord bot",
        short: "Runs a whole server by itself.",
        text: "One bot that runs a whole Discord server: logs, protection, levels and cards, all set up from its own website.",
        color: "#433a9e",
        cover: { pic: "sys_home", at: "86% 50%" },
        pics: ["sys_home", "sys_dash", "sys_cards", "sys_logs", "sys_rules", "sys_profile", "sys_top", "sys_credits"],
      },
      {
        id: "music",
        name: "Night Music",
        label: "Discord bot",
        short: "Type a song name and it plays.",
        text: "Type a song name in the channel and it plays, around the clock. It has its own player too, inside Discord or in the browser.",
        color: "#3e2f9e",
        cover: { pic: "mus_panel", at: "50% 62%" },
        pics: ["mus_panel", "nmv2", "nmv4", "nmv3", "nmv0", "mus_profile", "music1", "music2"],
      },
      {
        id: "nightai",
        name: "Night AI",
        label: "Discord bot",
        short: "Ask it anything in the chat.",
        text: "Ask it anything in the chat and it answers right there, for the whole server.",
        color: "#3178c9",
        cover: { pic: "ai_sky", at: "50% 100%" },
        floats: [
          { pic: "ai_prof", style: { width: "min(88cqw, 84cqh)", left: "50%", top: "50%", transform: "translate(-50%, -50%)" } },
        ],
        pics: ["ai_chat1", "ai_chat2", "ai_chat3", "ai_prof"],
      },
      {
        id: "trade",
        name: "Night Trade",
        label: "Discord bot",
        short: "Trades ETH, with its own dashboard.",
        text: "Trades ETH with the strategy I pick, from Discord commands, with a live dashboard. Shown in practice mode with sample numbers.",
        color: "#60779e",
        cover: { pic: "trade_dash", at: "56% 0" },
        pics: ["trade_dash", "trade_chat1", "trade_chat2", "trade_prof", "trade"],
      },
      {
        id: "ban",
        name: "Night Banner",
        label: "Discord bot",
        short: "Live member counts on the banner.",
        text: "Puts the live member and voice counts on the server banner, every ten minutes.",
        color: "#e0cfbf",
        cover: { pic: "ban_card", at: "50% 0" },
        pics: ["ban_app", "ban_time", "ban", "ban_prof"],
      },
      {
        id: "nick",
        name: "Night Nickname",
        label: "Discord bot",
        short: "Renames everyone in one command.",
        text: "Renames everyone in a server to one style with a single command.",
        color: "#6a789e",
        cover: { pic: "nick_card", at: "50% 0" },
        pics: ["nick_list", "nick_chat", "nick_help", "nick_prof"],
      },
      {
        id: "emoji",
        name: "Night Emoji",
        label: "Discord bot",
        short: "Send an emoji, it joins the server.",
        text: "Send an emoji or a sticker in the channel and it joins the server.",
        color: "#676b9e",
        cover: { pic: "emoji_card", at: "50% 0" },
        pics: ["emoji_stick", "emoji_chat", "emoji_picker", "emoji_prof"],
      },
    ],
  },
  {
    id: "sites",
    name: "Websites",
    color: "#2f9e86",
    works: [
      {
        id: "night",
        name: "Night",
        label: "Website",
        short: "The home of my Discord bots.",
        text: "The home of my Discord bots: AI, music, moderation, games, giveaways and nicknames, all for rent.",
        color: "#6d7c9e",
        cover: { pic: "night1", at: "50% 35%" },
        pics: ["night1", "night2", "night3", "night4"],
      },
      {
        id: "net",
        name: "NetScan",
        label: "Network tool",
        short: "Every device on your network.",
        text: "Lists every device on your network and warns you about the risky ones.",
        color: "#1d9e86",
        cover: { pic: "net1", at: "42% 0" },
        pics: ["net1", "net2", "net3", "net4"],
      },
      {
        id: "ai",
        name: "sa3d ai",
        label: "Website",
        short: "My own AI chat.",
        text: "My own AI chat, with saved conversations and ready-to-copy code.",
        color: "#8c8c9e",
        cover: { pic: "ai1", at: "50% 0" },
        pics: ["ai1", "ai2"],
      },
      {
        id: "news",
        name: "Night News",
        label: "Website",
        short: "Live TV news on a real 3D Earth.",
        text: "60 live channels on a real 3D Earth that turns to the city of each one. Five views: studio, globe, wall, maps and news, in Arabic and English.",
        color: "#44609e",
        cover: { pic: "news1" },
        pics: ["news1", "news_studio", "news_wall", "news_map", "news_list", "news_open", "news_phone"],
      },
      {
        id: "sws",
        name: "SwS For Delivery",
        label: "Website",
        short: "A delivery service and its app.",
        text: "The website of a delivery service, with an app for its orders and drivers.",
        color: "#124c9e",
        cover: { pic: "sws1", at: "24% 0" },
        pics: ["sws1", "sws3", "sws4", "swsph"],
      },
    ],
  },
  {
    id: "apps",
    name: "Windows apps",
    color: "#7a5bd0",
    works: [
      {
        id: "switch",
        name: "NightSwitch",
        label: "Windows app",
        short: "Change Steam account in one click.",
        text: "Switch between Steam accounts in one click, with ten color themes.",
        color: "#04779e",
        cover: { pic: "aurora" },
        floats: [
          { pic: "switch1", style: { height: "max(58cqh, 52cqw)", left: "12%", top: "21%" } },
        ],
        pics: ["switch1", "switch2", "switch3", "switch4"],
      },
      {
        id: "sahi",
        name: "Sahi",
        label: "Windows app",
        short: "Keeps your PC awake.",
        text: "A little owl keeps your PC awake while you're away, for as long as you choose. Fully in Arabic.",
        color: "#6a5f9e",
        back: "linear-gradient(160deg,#11143a,#3d3478 60%,#9a78b4)",
        floats: [
          { pic: "sahi_off", style: { height: "max(64cqh, 60cqw)", left: "7%", top: "7%" } },
          { pic: "sahi", style: { height: "max(68cqh, 64cqw)", right: "7%", top: "25%" } },
        ],
        pics: ["sahi", "sahi_off", "sahi_time"],
      },
      {
        id: "barq",
        name: "Barq",
        label: "Windows app",
        short: "Cleans up and speeds up your PC.",
        text: "One click clears junk files, frees up memory and resets the DNS cache, then shows how much it freed.",
        color: "#4a5196",
        cover: { pic: "barq_card", at: "50% 6%" },
        pics: ["barq_ready", "barq_run", "barq_done"],
      },
      {
        id: "zill",
        name: "Zill",
        label: "Windows app",
        short: "Records your mouse and keyboard.",
        text: "Records your mouse and keyboard, then repeats it for you. Pick the speed and how many times, and save it for later.",
        color: "#8c93a5",
        cover: { pic: "zill_card", at: "50% 14%" },
        pics: ["zill_ready", "zill_rec", "zill_play"],
      },
    ],
  },
  {
    id: "me",
    name: "My site",
    note: "sa3d95.online",
    color: "#2436d6",
    works: [
      {
        id: "site",
        name: "sa3d95.online",
        label: "My personal site",
        short: "My own website, made of moving metal pins.",
        text: "My own website. Thousands of metal pins turn into everything I build, live on your screen.",
        color: "#0517c1",
        cover: { pic: "mainsite", at: "72% 50%" },
        pics: ["mainsite", "me_windows", "me_mobile", "me_web", "me_backend", "me_security"],
      },
    ],
  },
];

export const works = decks.flatMap((deck) => deck.works);
