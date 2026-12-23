// Ember OS releases. The download page is built from this list.
//
// To publish a new version:
//   1. Upload its files to SourceForge in a new folder named after the version (for example 2.2.0).
//   2. Copy the first entry below, paste it above, and change the version, date, notes and files.
// Newest release goes first. "folder" is the SourceForge folder; "soon: true" shows a "Coming soon" button.

var EMBER_DOWNLOADS = "https://sourceforge.net/projects/emberos/files/";

var EMBER_RELEASES = [
  {
    version: "2.1.2",
    date: "2026-12-22",
    notes: [
      "Smoother microphone: fixed choppy sound when recording",
      "Ember Camera records in 720p for steadier video"
    ],
    files: [
      { kind: "img", folder: "2.1.2", name: "ember-os-2.1.2-usb.img", size: 2949644288,
        sha256: "0898e6213d7539db55548de96d181e66f813997ddff4ec1ef9dd4261d41d888e" },
      { kind: "iso", soon: true },
      { kind: "sums", folder: "2.1.2", name: "SHA256SUMS.txt", size: 0 }
    ]
  },
  {
    version: "2.1.1",
    date: "2026-12-22",
    notes: [
      "Ember Share now shows an Accept or Decline prompt when a phone sends you files",
      "Camera videos no longer stop after one second",
      "Google Drive backup uses your own sign-in key"
    ]
  },
  {
    version: "2.1",
    date: "2026-12-22",
    notes: [
      "Locked save area: your files are encrypted and Ember OS asks for your password before it starts",
      "New Ember Control Center for Turbo mode, security, backups, gaming and health checks",
      "Built-in Ember Share for sending files from Android phones",
      "One-click Google Drive backup",
      "Gaming pack: controllers, Proton-GE, GameMode and a performance overlay"
    ]
  },
  {
    version: "2.0",
    date: "2026-12-22",
    notes: [
      "Ember Camera app and phone sharing",
      "Faster start-up and better performance",
      "Works with big USB sticks (up to 256 GB and more)"
    ]
  },
  {
    version: "1.0",
    date: "2026-12-21",
    notes: [
      "First release: KDE Plasma desktop, Firefox, Chromium and Steam with Proton",
      "Saves your files on the USB stick and leaves Windows untouched"
    ]
  }
];
