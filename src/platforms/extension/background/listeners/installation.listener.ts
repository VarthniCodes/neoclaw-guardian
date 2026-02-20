import type { IStorageProvider } from '@/core';
import { DEFAULT_SETTINGS } from '@/core';

export class InstallationListener {
  constructor(private storage: IStorageProvider) {}

  register(): void {
    chrome.runtime.onInstalled.addListener(async (details) => {
      if (details.reason === 'install') {
        await this.storage.set('settings', {
          ...DEFAULT_SETTINGS,
          updatedAt: Date.now(),
        });
        console.log('[NeoClaw] Extension installed, default settings initialized.');
      }

      if (details.reason === 'update') {
        console.log(`[NeoClaw] Extension updated to version ${chrome.runtime.getManifest().version}`);
      }
    });
  }
}
