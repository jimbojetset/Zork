# Zork.net

A C# port of Dungeon (Zork I) - the classic text adventure game originally developed at MIT in the late 1970s.

## About

Zork is one of the earliest interactive fiction computer games. You explore the ruins of an ancient empire lying far underground, solving puzzles and collecting treasures. The game is entirely text-based - you type commands and the game describes what happens.

This is a port of the original Fortran source code to C#, targeting .NET 10.

## Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)

## Building

From the repository root:

```bash
dotnet build
```

## Running

From the repository root:

```bash
dotnet run --project Zork/Zork.csproj
```

Or navigate to the Zork directory first:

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
| `SAVE` | Save your game |
| `RESTORE` | Restore a saved game |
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

- `Zork/` - Main executable project
- `Zork.net/` - Core game library containing all game logic
  - `dtextc.dat` - Game data file (room descriptions, messages, etc.)

## License

This is a port of the original Zork/Dungeon source code. The original game was created by Tim Anderson, Marc Blank, Bruce Daniels, and Dave Lebling at MIT.
