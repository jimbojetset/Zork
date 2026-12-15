const byId = id => document.getElementById(id);
const log = byId('log');
const input = byId('input');
const command = byId('command');
const saveKey = 'zork.save.v1';
let engine, game, ready, historyIndex, timer;

function print(text, style = '') {
    if (!text) return;
    const p = document.createElement('p');
    p.className = style;
    // The original database wraps prose for an 80-column terminal.
    p.textContent = text.replace(/([^\n])\n(?=\S)/g, '$1 ');
    log.append(p);
    log.scrollTop = log.scrollHeight;
    return p;
}

function focusInput() {
    if (matchMedia('(pointer: fine)').matches && !document.querySelector('dialog[open]'))
        input.focus({ preventScroll: true });
}

function setReady(enabled, placeholder) {
    ready = enabled;
    input.placeholder = placeholder;
    input.readOnly = !enabled;
    command.querySelector('button').disabled = !enabled;
    for (const button of document.querySelectorAll('nav [data-command], #move, #save'))
        button.disabled = !enabled;
}

function failure() {
    clearTimeout(timer);
    engine.terminate();
    setReady(false, 'Game stopped');
    print('The game stopped unexpectedly. Choose Restart or restore a saved game.', 'notice');
}

function start(saved) {
    clearTimeout(timer);
    engine?.terminate();
    game = saved ?? { seed: Math.floor(Math.random() * 2147483647), commands: [] };
    historyIndex = game.commands.length;
    log.replaceChildren();
    input.value = '';
    input.disabled = false;
    setReady(false, saved ? 'Restoring…' : 'Loading game…');
    engine = new Worker('./engine.js', { type: 'module' });
    engine.onerror = failure;
    engine.onmessage = ({ data }) => {
        clearTimeout(timer);
        if (data.error) return failure();
        if (data.room) byId('room').textContent = data.room;
        byId('score').textContent = data.score + '/' + data.maxScore;
        byId('moves').textContent = data.moves;

        if (saved) {
            print('Game restored.', 'notice');
            if (game.commands.length) print('> ' + game.commands.at(-1), 'turn');
            saved = null;
        }
        const [welcome, rest] = data.text.split(/\t+This version created /);
        if (rest) {
            const line = print(welcome, 'turn');
            const date = document.createElement('small');
            date.textContent = 'This version created ' + rest.split('\n')[0];
            line.append(date);
            print(rest.slice(rest.indexOf('\n')).trim());
        } else {
            print(data.text);
        }

        if (data.over) {
            engine.terminate();
            setReady(false, 'Restart or restore to play again');
        } else {
            setReady(true, data.prompt ? 'What will you do?' : 'Your reply…');
            focusInput();
        }
    };
    engine.postMessage(game);
    timer = setTimeout(failure, 60000);
}

function confirmAction(action, warning, proceed) {
    const dialog = byId('confirm');
    byId('question').textContent = action + ' game?';
    byId('warning').textContent = warning;
    byId('accept').textContent = action;
    dialog.returnValue = '';
    dialog.onclose = () => {
        if (dialog.returnValue === 'yes') proceed();
    };
    dialog.showModal();
}

function save() {
    try {
        localStorage.setItem(saveKey, JSON.stringify(game));
        print('Game saved in this browser.', 'notice');
    } catch {
        print('Unable to save. Check your browser’s site storage settings.', 'notice');
    }
}

function restore() {
    let saved;
    try {
        saved = JSON.parse(localStorage.getItem(saveKey));
    } catch {
        return print('Unable to read the saved game.', 'notice');
    }
    if (!saved) return print('No saved game in this browser.', 'notice');
    if (!Number.isInteger(saved.seed) || !Array.isArray(saved.commands) ||
        !saved.commands.every(line => typeof line === 'string')) {
        return print('This save cannot be read.', 'notice');
    }
    confirmAction('Restore', 'Replace your current game with the last save?', () => start(saved));
}

function play(text) {
    const line = text.trim();
    if (!line || !ready) return;
    input.value = '';
    switch (line.toLowerCase()) {
        case 'save': return save();
        case 'restore': return restore();
        case 'restart': return byId('restart').click();
        case 'help': return byId('help').click();
    }
    print('> ' + line, 'turn');
    game.commands.push(line);
    historyIndex = game.commands.length;
    setReady(false, '…');
    engine.postMessage(line);
    timer = setTimeout(failure, 10000);
}

command.onsubmit = event => {
    event.preventDefault();
    play(input.value);
};
input.onkeydown = event => {
    if (!ready) return;
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const step = event.key === 'ArrowUp' ? -1 : 1;
    historyIndex = Math.max(0, Math.min(game.commands.length, historyIndex + step));
    input.value = game.commands[historyIndex] ?? '';
};
for (const button of document.querySelectorAll('[data-command]')) {
    button.onclick = () => {
        button.closest('dialog')?.close();
        play(button.dataset.command);
    };
}
for (const dialog of document.querySelectorAll('dialog'))
    dialog.addEventListener('close', focusInput);
byId('move').onclick = () => byId('compass').showModal();
byId('help').onclick = () => byId('guide').showModal();
byId('save').onclick = () => { save(); focusInput(); };
byId('restore').onclick = restore;
byId('restart').onclick = () => confirmAction('Restart', 'Unsaved progress will be lost. Your saved game will stay available.', () => start());
start();
