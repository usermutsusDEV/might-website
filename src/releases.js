export const releases = [
  {
    version: '1.3.2',
    date: 'December 2026',
    current: true,
    highlights: ['A sharper, faster everyday browser experience.', 'Nyxa AI refinements and improved search responses.', 'Stability and performance improvements across the app.', 'Might for Android: Might Search, tabs, SafeSearch, bookmarks and downloads.'],
    downloads: [
      { platform: 'Windows', detail: 'Windows 10 or later · 64-bit', file: 'Might-v1.3.2-win32-x64.zip', url: 'https://github.com/usermutsusDEV/might-website/releases/download/v1.3.2/Might-v1.3.2-win32-x64.zip', icon: '⊞' },
      { platform: 'macOS', detail: 'Intel Mac · x64', file: 'Might-v1.3.2-mac-x64.zip', url: 'https://github.com/usermutsusDEV/might-website/releases/download/v1.3.2/Might-v1.3.2-mac-x64.zip', icon: '⌘' },
      { platform: 'Android', detail: 'Android 7.0 or later · APK', file: 'Might-v1.3.2-android.apk', url: 'https://github.com/usermutsusDEV/might-website/releases/download/v1.3.2/Might-v1.3.2-android.apk', icon: '◆' },
    ],
  },
]

export const currentRelease = releases.find((release) => release.current)
