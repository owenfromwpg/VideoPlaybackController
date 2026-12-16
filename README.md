# Video Playback Controller

![version](https://img.shields.io/amo/v/video-playback-controller.svg)

Control the speed of video and audio on any website, with a slider, preset buttons, keyboard shortcuts, and the current speed shown on the toolbar icon.

> **This is a fork of [Playback speed](https://github.com/WaldiPL/playbackSpeed) by [WaldiPL](https://github.com/WaldiPL).**
> The original has not been updated since 2021, so this version continues it with fixes and updates. All credit for the original extension goes to WaldiPL. Maintained by [YOUR NAME](https://github.com/YOURUSERNAME).

## Screenshot

![Video Playback Controller popup](screenshots/1.png)

## Features

- Speed slider with a live readout, plus **+** and **-** buttons
- One-click preset speeds (1x, 1.25x, 1.5x, 2x and 3x by default)
- Play/pause, mute and loop controls
- Rewind and fast-forward buttons (available through customization)
- Speed badge on the toolbar icon
- Keyboard shortcuts for speeding up, slowing down and resetting
- Works with video and audio, including embedded frames
- Light, dark and automatic popup themes
- Customizable popup: drag buttons between rows, add rows, and add your own preset speeds from the options page

## Download

**Firefox Add-ons:** https://addons.mozilla.org/firefox/addon/video-playback-controller/

## Keyboard shortcuts

| Action | Default shortcut |
| --- | --- |
| Increase speed | `Ctrl+Shift+Period` |
| Decrease speed | `Ctrl+Shift+Comma` |
| Reset speed to 1x | `Ctrl+Shift+Up` |

Rewind, fast-forward, play/pause, loop and mute have no default shortcut. You can assign them, or change any of the above, in Firefox under **Add-ons and themes > gear icon > Manage Extension Shortcuts**.

## Requirements

- Firefox 140 or newer (Firefox for Android 142 or newer)

## Permissions

| Permission | Why it's needed |
| --- | --- |
| Tabs / Active Tab | To find the current tab and send it playback commands |
| Storage | To save your settings (steps, theme, popup layout) in your browser |
| `<all_urls>` | To control videos and audio on any site, including embedded players |

No data is collected or sent anywhere. Settings stay in your browser.

## What's changed from the original

- Automatic theme now follows Firefox's light/dark setting
- Toolbar icon is visible on both light and dark toolbars
- Simplified default popup layout and new default keyboard shortcuts
- Updated manifest for current Firefox versions, including the data collection declaration
- Updated unique add-on ID and name, so it can be installed separately from the original

## Development

1. Clone the repository.
2. In Firefox, open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on** and choose `manifest.json` from the `src` folder.

To build a package, run `npx web-ext build --source-dir src` from the repository root. Run `npx web-ext lint --source-dir src` to check it.

## Credits

- Original extension by [WaldiPL](https://github.com/WaldiPL/playbackSpeed)
- [jQuery](https://jquery.com) and [jQuery UI](https://jqueryui.com), included unmodified for the options page

## License

This project is licensed under the same license as the original extension. See the [LICENSE](LICENSE) file.
