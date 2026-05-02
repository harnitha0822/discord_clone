# Discord Clone — Rediscord UI Edition

A full-stack Discord clone with the **Rediscord** design system applied to the frontend.

## What was merged

- **Backend + Auth + WebRTC + Socket.IO** — kept entirely from `discord-clone-final` (unchanged)
- **Frontend UI** — completely replaced with the Rediscord design system:
  - Tailwind-inspired dark theme via CSS custom properties
  - Discord-accurate color palette (`--bg`, `--bg-mid`, `--bg-fg`, `--primary`, `--green`)
  - Server icon rail sidebar with pill hover indicators
  - DM channel list with online status badges
  - Voice status footer with mic/deafen/logout controls
  - Discord-accurate message layout (grouped messages, date separators, avatar + username header)
  - Floating voice/video room panel with glass-morphism controls
  - Custom auth pages (login & register) with Discord branding
  - No MUI dependency — pure React with inline styles matching Rediscord tokens

## Project Structure

```
discord-clone-final/
├── backend/          # Node.js + Express + Socket.IO (unchanged)
└── frontend/         # React app — Rediscord UI
    └── src/
        ├── App.js
        ├── index.css              ← Rediscord CSS variables & scrollbar
        ├── authPages/             ← Login & Register pages (restyled)
        ├── Dashboard/
        │   ├── AppBar/            ← Top header bar + dropdown menu
        │   ├── FriendsSideBar/    ← DM channel list + user footer
        │   ├── Messenger/         ← Chat area (messages + input)
        │   ├── Room/              ← Voice/video floating panel
        │   └── SideBar/           ← Server icon rail
        ├── realtimeCommunication/ ← Socket.IO + WebRTC (unchanged)
        ├── shared/                ← Avatar, AuthBox, buttons (restyled)
        └── store/                 ← Redux store (unchanged)
```

## Getting Started

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm start
```

> The frontend runs on **http://localhost:3000** and connects to the backend on **http://localhost:5000** by default.

## Features

- User registration & login (JWT auth)
- Real-time direct messaging via Socket.IO
- Friends system (send/accept/reject invitations)
- Online presence indicators
- Voice/video rooms (WebRTC peer-to-peer)
- Screen sharing
- Session recording + download
- Audio-only mode

## Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#1e1f22` | Sidebar background |
| `--bg-mid` | `#2b2d31` | DM panel background |
| `--bg-fg` | `#313338` | Main chat background |
| `--primary` | `#5865F2` | Brand blue (buttons, accents) |
| `--green` | `#3ba55d` | Online indicator, add server |
