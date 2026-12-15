using System;
using System.IO;
using System.Runtime.InteropServices.JavaScript;
using System.Threading.Tasks;
using Zork.Core;
using Zork.Core.Helpers;

internal static partial class Program
{
    [JSImport("readLine", "game")]
    private static partial Task<string> ReadLine(string text, string room, int score, int maxScore, int moves, bool prompt);

    [JSImport("finished", "game")]
    private static partial void Finished(string text, int score, int maxScore, int moves);

    private static async Task Main(string[] args)
    {
        using var data = typeof(Program).Assembly.GetManifestResourceStream("dtextc.dat");
        var bytes = new byte[data.Length];
        data.ReadExactly(bytes);
        var game = DataLoader.LoadData(bytes, int.Parse(args[0]));

        using var output = new StringWriter();
        Console.SetOut(output);

        string Flush()
        {
            var text = output.ToString().Trim();
            output.GetStringBuilder().Clear();
            return text;
        }

        await game.PlayAsync(prompt =>
        {
            var text = Flush();
            // Reading a short room description for the status bar must not count as turn output.
            var told = game.Player.TelFlag;
            var position = game.DataPosition;
            if (RoomHandler.IsRoomLit(game.Player.Here, game))
                MessageHandler.Speak(game.Rooms.RoomDescriptions2[game.Player.Here - 1], game);
            else
                output.Write("Darkness");
            game.Player.TelFlag = told;
            game.DataPosition = position;
            return ReadLine(text, Flush(), game.Adventurers.Scores[0], game.State.MaxScore, game.State.Moves, prompt);
        });

        Finished(Flush(), game.Adventurers.Scores[0], game.State.MaxScore, game.State.Moves);
    }
}
