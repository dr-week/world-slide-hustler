import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { chromium } from 'playwright';

let browser = null;
let page = null;

const server = new Server(
  { name: 'world-slide-hustler-mcp', version: '1.0.0' },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    { name: 'game_open', description: 'Open the game in Chromium', inputSchema: { type: 'object', properties: { url: { type: 'string' } } } },
    { name: 'game_state', description: 'Get live game stats', inputSchema: { type: 'object', properties: {} } },
    { name: 'game_input', description: 'Send input action (left, right, boost, flip)', inputSchema: { type: 'object', properties: { action: { type: 'string' }, durationMs: { type: 'number' } }, required: ['action'] } },
    { name: 'game_screenshot', description: 'Capture PNG screenshot', inputSchema: { type: 'object', properties: {} } },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const { name, arguments: args = {} } = req.params;
  if (name === 'game_open') {
    if (!browser) browser = await chromium.launch({ headless: true });
    page = await browser.newPage({ viewport: { width: 430, height: 932 } });
    await page.goto(args.url || 'http://localhost:5173', { waitUntil: 'domcontentloaded' });
    return { content: [{ type: 'text', text: 'Opened game' }] };
  }
  if (!page) return { content: [{ type: 'text', text: 'Call game_open first' }] };
  if (name === 'game_state') {
    const stats = await page.evaluate(() => window.__GAME_DEBUG__?.getStats?.() ?? null);
    return { content: [{ type: 'text', text: JSON.stringify(stats) }] };
  }
  if (name === 'game_input') {
    const ms = Number(args.durationMs || 400);
    await page.evaluate(({ a }) => window.__GAME_DEBUG__?.setInput?.({ [a]: true }), { a: args.action });
    await page.waitForTimeout(ms);
    await page.evaluate(({ a }) => window.__GAME_DEBUG__?.setInput?.({ [a]: false }), { a: args.action });
    return { content: [{ type: 'text', text: `Sent ${args.action} for ${ms}ms` }] };
  }
  if (name === 'game_screenshot') {
    const buf = await page.screenshot({ type: 'png' });
    return { content: [{ type: 'image', data: buf.toString('base64'), mimeType: 'image/png' }] };
  }
  return { content: [{ type: 'text', text: 'Unknown tool' }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
