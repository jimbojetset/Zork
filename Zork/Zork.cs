using System;
using Zork.Core;

namespace Zork
{
    public class Zork
    {
        public static void Main(string[] args)
        {
            Console.CancelKeyPress += (sender, e) =>
            {
                Console.WriteLine("\nGoodbye!");
                Environment.Exit(0);
            };
            
            var game = Game.Initialize();
            game.Play();
            Console.ReadLine();
        }
    }
}