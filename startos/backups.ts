import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(
  async ({ effects }) =>
    sdk.Backups.ofVolumes('main').setOptions({
      // Copies the SDK sets aside of config files it couldn't parse.
      exclude: ['/config.json.unparseable-*', '/store.json.unparseable-*'],
    }),
)
