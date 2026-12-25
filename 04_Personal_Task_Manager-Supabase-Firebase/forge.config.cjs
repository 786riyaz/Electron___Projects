const path = require('node:path')
const icon = path.join(__dirname, 'assets', 'icon')

module.exports = {
  packagerConfig: {
    asar: true,
    icon,
    executableName: 'PersonalTaskManager',
    extraResource: [path.join(__dirname, 'assets')],
    protocols: [{ name: 'Personal Task Manager', schemes: ['taskmanager'] }],
    // ship only the built app, the Electron code and runtime dependencies
    ignore: p => p !== '' && !/^\/(dist|electron|node_modules|package\.json)($|\/)/.test(p),
  },
  makers: [
    { name: '@electron-forge/maker-squirrel', config: { name: 'PersonalTaskManager', title: 'Personal Task Manager', authors: 'Personal Task Manager', description: 'Personal Task Manager', setupExe: 'Personal Task Manager Setup.exe', setupIcon: `${icon}.ico` } },
    { name: '@electron-forge/maker-zip', platforms: ['darwin'] },
    { name: '@electron-forge/maker-deb', config: { options: { bin: 'PersonalTaskManager', name: 'personal-task-manager', productName: 'Personal Task Manager', icon: `${icon}.png`, mimeType: ['x-scheme-handler/taskmanager'] } } },
  ],
}
