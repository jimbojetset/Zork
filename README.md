# Zork.net

[Play Zork in your browser](https://jimbojetset.github.io/Zork/)

A C# port of Dungeon (Zork I) - the classic text adventure game originally developed at MIT in the late 1970s.

## About

Zork is one of the earliest interactive fiction computer games. You explore the ruins of an ancient empire lying far underground, solving puzzles and collecting treasures. The game is entirely text-based - you type commands and the game describes what happens.

This is a port of the original Fortran source code to C#, targeting .NET 10.

## Browser game

The game runs locally in your browser using WebAssembly. Type a command and press Enter, or use the buttons below the transcript. The up and down arrow keys recall earlier commands.

Use **Save** before leaving the page. **Restore** loads the last save from the same browser profile on this device. Each save replaces the previous one. The browser stores the random seed and command history locally, then replays the commands to restore your game. Clearing site data deletes the save.

## Building from source

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- For the web build, install the WebAssembly tools with `dotnet workload install wasm-tools`.

Build the solution from the repository root.

```bash
dotnet build
```

### Run the browser game locally

Publish the web project and serve the generated `wwwroot` over HTTP. For example, with Python 3 installed, run

```bash
dotnet publish Zork.Web -c Release -o Zork.Web/bin/site
python3 -m http.server 8080 --bind 127.0.0.1 --directory Zork.Web/bin/site/wwwroot
```

Open [localhost:8080](http://localhost:8080/). GitHub Pages serves the contents of the published `wwwroot` from the root of the `gh-pages` branch. Keep `.nojekyll` there so Pages serves the `_framework` directory. Changes to `main` require a new publish to update the site.

### Run the console game

From the repository root, run

```bash
dotnet run --project Zork/Zork.csproj
```

Alternatively, run it from the Zork directory.

```bash
cd Zork
dotnet run
```

## How to Play

Zork is a text adventure - you interact with the game by typing commands in plain English.

### Basic Commands

| Command | Description |
|---------|-------------|
| `LOOK` | Describe your surroundings |
| `INVENTORY` or `I` | List items you're carrying |
| `TAKE <item>` | Pick up an item |
| `DROP <item>` | Put down an item |
| `OPEN <item>` | Open something (door, mailbox, etc.) |
| `READ <item>` | Read something |
| `EXAMINE <item>` | Look at something more closely |

### Movement

Move by typing a direction:
- `NORTH`, `SOUTH`, `EAST`, `WEST` (or `N`, `S`, `E`, `W`)
- `UP`, `DOWN` (or `U`, `D`)
- `NORTHEAST`, `NORTHWEST`, `SOUTHEAST`, `SOUTHWEST` (or `NE`, `NW`, `SE`, `SW`)

### Other Commands

| Command | Description |
|---------|-------------|
| `SCORE` | Check your current score |
| `SAVE` | Save your game in this browser |
| `RESTORE` | Restore a browser save |
| `QUIT` | Exit the game |

### Tips

- Explore everywhere and examine everything
- Take notes - you may need to remember clues
- Save often - it's easy to die in Zork!
- If you get stuck, try different verbs or look more carefully at your surroundings

### Walkthroughs & Solutions

If you get stuck or want a complete runthrough of the game, these resources can help:

- **[GameFAQs Zork I Walkthroughs](https://gamefaqs.gamespot.com/pc/564446-zork-i/faqs)** - Multiple complete walkthroughs and guides
- **[IF Archive Dungeon Solution](https://www.ifarchive.org/if-archive/solutions/dungeon.sol)** - Step-by-step solution to Dungeon version 3.1
- **[IF Archive Infocom Hints & Solutions](https://www.ifarchive.org/indexes/if-archive/infocom/hints/solutions/)** - Hints and solutions for Infocom games including Zork

## Project Structure

- `Zork/` - Console game
- `Zork.Web/` - Browser game and static site
- `Zork.net/` - Core game library containing all game logic
  - `dtextc.dat` - Game data file (room descriptions, messages, etc.)

## License

This is a port of the original Zork/Dungeon source code. The original game was created by Tim Anderson, Marc Blank, Bruce Daniels, and Dave Lebling at MIT.
