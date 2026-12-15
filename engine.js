import { dotnet } from "./_framework/dotnet.js";

// Each game has its own runtime, including the original engine's static puzzle state.
self.onmessage = async ({ data: { seed, commands } }) => {
    try {
        const runtime = await dotnet.create();
        // Repeat the saved commands with the same random seed, skipping intermediate prompts.
        let replay = 0;
        runtime.setModuleImports('game', {
            async readLine(text, room, score, maxScore, moves, prompt) {
                if (replay < commands.length) return commands[replay++];
                postMessage({ text, room, score, maxScore, moves, prompt });
                return new Promise(resolve => {
                    self.onmessage = event => resolve(event.data);
                });
            },
            finished(text, score, maxScore, moves) {
                postMessage({ text, score, maxScore, moves, over: true });
            }
        });
        await runtime.runMain(runtime.getConfig().mainAssemblyName, [String(seed)]);
    } catch (error) {
        console.error(error);
        postMessage({ error: true });
    }
};
