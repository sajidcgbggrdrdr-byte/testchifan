import { DurableObject } from "cloudflare:workers";
import type { RotatorLink } from '@shared/types';
// Helper function to generate a short ID. Cannot be imported from src/.
function generateShortId(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
export class GlobalDurableObject extends DurableObject {
    private async getLinksMap(): Promise<Map<string, RotatorLink>> {
        // When data is retrieved from storage, it's a plain object, not a Map instance.
        // We need to re-hydrate it into a Map.
        const linksObject = await this.ctx.storage.get<Record<string, RotatorLink>>("links");
        return linksObject ? new Map(Object.entries(linksObject)) : new Map();
    }
    private async saveLinksMap(linksMap: Map<string, RotatorLink>): Promise<void> {
        // Storage can't store a Map directly, so we convert it to a plain object.
        const linksObject = Object.fromEntries(linksMap);
        await this.ctx.storage.put("links", linksObject);
    }
    async getLinks(): Promise<RotatorLink[]> {
        const linksMap = await this.getLinksMap();
        const linksArray = Array.from(linksMap.values());
        // Sort by creation date, newest first
        return linksArray.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    async createLink(urls: string[]): Promise<RotatorLink> {
        const linksMap = await this.getLinksMap();
        let id: string;
        do {
            id = generateShortId();
        } while (linksMap.has(id));
        const newLink: RotatorLink = {
            id,
            urls,
            createdAt: new Date().toISOString(),
        };
        linksMap.set(id, newLink);
        await this.saveLinksMap(linksMap);
        return newLink;
    }
    async getLinkById(id: string): Promise<RotatorLink | undefined> {
        const linksMap = await this.getLinksMap();
        return linksMap.get(id);
    }
    async deleteLink(id: string): Promise<boolean> {
        const linksMap = await this.getLinksMap();
        if (linksMap.has(id)) {
            linksMap.delete(id);
            await this.saveLinksMap(linksMap);
            return true;
        }
        return false;
    }
}