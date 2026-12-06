# Near-Camera Teleprompter

A free teleprompter that sits right under your webcam, so you can read your speech on Zoom, Meet or Teams while it looks like you're talking straight to the audience.

It runs in your browser. Nothing to download or install, no account, and your script never leaves your computer (except in voice mode; see below).

**Use it:** https://YOUR-GITHUB-USERNAME.github.io/near-camera-teleprompter/

## How to use it

1. Open the link in **Chrome** or **Edge**.
2. Paste your speech into the box. It's saved in your browser automatically.
3. Pick a scrolling mode:
   - **Auto-scroll:** the text moves at a steady speed. Press <kbd>↑</kbd> / <kbd>↓</kbd> to speed it up or slow it down while you talk.
   - **Follow my voice:** the text moves as you speak, using your microphone. It skips ahead if you skip a sentence and waits if you ad-lib.
4. Click **Open prompter**. A small window pops up that stays on top of every other app.
5. Drag that window right under your camera and resize it so only 2–3 lines show.
6. Click the prompter once, then press <kbd>Space</kbd> to start.

Read the line next to the blue ▶ marker. It sits near the top of the window, so your eyes stay close to the lens.

## Keys

| Key | Action |
| --- | --- |
| <kbd>Space</kbd> | Play / pause (voice mode: start / stop listening) |
| <kbd>↑</kbd> <kbd>↓</kbd> | Faster / slower |
| <kbd>+</kbd> <kbd>−</kbd> | Bigger / smaller text |
| <kbd>→</kbd> <kbd>←</kbd>, <kbd>Page Down</kbd> <kbd>Page Up</kbd> | Jump forward / back a line (presentation clickers work too) |
| <kbd>R</kbd> | Back to the start |

You can also scroll by hand with your trackpad or mouse wheel. Buttons appear when you hover over the prompter.

## Good to know

- **Chrome or Edge only for the floating window.** In Safari or Firefox the prompter opens as a normal pop-up that can fall behind Zoom.
- **Keys only work while the prompter window is focused.** Browsers can't listen for keys while you're clicked into Zoom, so click the prompter first or use the hover buttons.
- **Voice mode uses Chrome's speech recognition**, which sends your audio to Google to turn it into text. Auto-scroll mode is completely offline. Voice mode needs an internet connection.
- **Share a window, not your whole screen.** If you share your entire screen, your audience will see the prompter too.
- **Keep the main tab open.** Closing it closes the prompter.
- **External webcam?** Put the prompter on the same screen, right below the webcam.

## Running it yourself

It's plain HTML and JavaScript with no build step. To run it locally:

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. Run the voice-matching tests with `node test.js`.

## License

MIT. Use it, share it, change it.
