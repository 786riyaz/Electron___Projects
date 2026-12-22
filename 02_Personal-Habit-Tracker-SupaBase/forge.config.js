module.exports = {
  packagerConfig: {
    name: 'Personal Activity Tracker',
    extraResource: ['react-app/dist'],
    ignore: [/^\/react-app/, /^\/supabase/],
  },
  makers: [{ name: '@electron-forge/maker-squirrel' }],
};
