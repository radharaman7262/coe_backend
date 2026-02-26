import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class cache {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  // Remove cache by substring
  async removeCache(conditionSubstring: string): Promise<void> {
    if (process.env.CACHE_ENABLED === 'true') {
      const store = (this.cacheManager as any).store; // 👈 fix
      const storeKeys: string[] = await store.keys();

      const deletePromises = storeKeys
        .filter((key) => key.includes(conditionSubstring))
        .map((key) => this.cacheManager.del(key));

      await Promise.all(deletePromises);
    }
  }

  // Get from cache
  async getFromCache(key: string) {
    if (key && process.env.CACHE_ENABLED === 'true') {
      return await this.cacheManager.get(key);
    }
  }

  // Set to cache
  async setToCache(key: string, data: any) {
    if (process.env.CACHE_ENABLED === 'true') {
      await this.cacheManager.set(key, data);
    }
  }

  async clearAllCache(): Promise<void> {
    if (process.env.CACHE_ENABLED === 'true') {
      await this.cacheManager.reset();
    }
  }
}
