import { Inject, Injectable } from '@nestjs/common';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';

@Injectable()
export class cache {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  // To do this cache_remove function will be asynchronous
  async removeCache(conditionSubstring: string): Promise<void> {
    if (process.env.CACHE_ENABLED === 'true') {
      const storeKeys = await this.cacheManager.store.keys();
      const deletePromises = storeKeys
        .filter((key) => key.includes(conditionSubstring))
        .map((key) => {
          this.cacheManager.del(key);
        });
      await Promise.all(deletePromises);
    }
  }
  // To check cache
  async getFromCache(key: string) {
    if (key && process.env.CACHE_ENABLED === 'true') {
      return await this.cacheManager.get(key);
    }
  }
  // To set data in cache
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
