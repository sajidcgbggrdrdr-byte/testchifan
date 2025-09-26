import { Hono } from "hono";
import { Env } from './core-utils';
import type { RotatorLink, ApiResponse } from '@shared/types';
import { z } from 'zod';
import { zValidator } from '@hono/zod-validator';
const createLinkSchema = z.object({
    urls: z.array(z.string().url("���输入有效的URL")).min(1, "至少需要一个URL"),
});
export function userRoutes(app: Hono<{ Bindings: Env }>) {
    // --- Link Management API ---
    app.get('/api/links', async (c) => {
        const durableObjectStub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
        const data = await durableObjectStub.getLinks();
        return c.json({ success: true, data } satisfies ApiResponse<RotatorLink[]>);
    });
    app.post('/api/links', zValidator('json', createLinkSchema), async (c) => {
        const { urls } = c.req.valid('json');
        const durableObjectStub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
        const data = await durableObjectStub.createLink(urls);
        return c.json({ success: true, data } satisfies ApiResponse<RotatorLink>, 201);
    });
    app.delete('/api/links/:id', async (c) => {
        const id = c.req.param('id');
        const durableObjectStub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
        const success = await durableObjectStub.deleteLink(id);
        if (success) {
            return c.json({ success: true });
        }
        return c.json({ success: false, error: 'Link not found' }, 404);
    });
    // --- Redirection Route ---
    // CRITICAL FIX: Moved from /r/:id to /api/r/:id to be handled by the worker, not the client-side router.
    app.get('/api/r/:id', async (c) => {
        const id = c.req.param('id');
        const durableObjectStub = c.env.GlobalDurableObject.get(c.env.GlobalDurableObject.idFromName("global"));
        const link = await durableObjectStub.getLinkById(id);
        if (link && link.urls.length > 0) {
            const randomIndex = Math.floor(Math.random() * link.urls.length);
            const targetUrl = link.urls[randomIndex];
            return c.redirect(targetUrl, 302);
        }
        // If link not found or has no URLs, redirect to the home page.
        const url = new URL(c.req.url);
        // Construct the base URL (scheme + hostname) and redirect to root.
        const homeUrl = `${url.protocol}//${url.hostname}`;
        return c.redirect(homeUrl, 302);
    });
}