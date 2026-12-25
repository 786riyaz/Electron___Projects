module.exports = {
  packagerConfig: {
    asar: true,
    name: 'Personal Habit Tracker',
    executableName: 'PersonalHabitTracker', // internal file name; Windows shows the name above
    win32metadata: { CompanyName: 'Personal Habit Tracker', ProductName: 'Personal Habit Tracker', FileDescription: 'Personal Habit Tracker' },
    icon: 'electron/icon',
    // Only the Electron code, the built pages and runtime packages go into the app.
    ignore: (p) => p !== '' && !/^\/(package\.json|electron|web|node_modules)(\/|$)/.test(p),
  },
  makers: [
    { name: '@electron-forge/maker-squirrel', config: {
      name: 'PersonalHabitTracker', // package id, spaces are not allowed
      title: 'Personal Habit Tracker', authors: 'Personal Habit Tracker', description: 'Personal Habit Tracker',
      exe: 'PersonalHabitTracker.exe', setupExe: 'Personal Habit Tracker Setup.exe', setupIcon: 'electron/icon.ico' } },
    { name: '@electron-forge/maker-zip', platforms: ['win32'] },
  ],
};
