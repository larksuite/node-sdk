import { randomBytes } from 'crypto';
import { once } from 'events';
import { createServer, ServerResponse } from 'http';
import { AddressInfo } from 'net';
import { Readable } from 'stream';
import { Client } from '../client';

test('Coworker exposes the first SSE frame before the response ends', async () => {
    const frame = 'id: 1\ndata: {"delta":"hello"}\n\n';
    let response: ServerResponse | undefined;
    const server = createServer((req, res) => {
        if (req.url !== '/open-apis/coworker/v1/sessions/s1/messages/m1/stream') {
            res.writeHead(404).end();
            return;
        }
        response = res;
        res.writeHead(200, { 'Content-Type': 'text/event-stream' });
        res.write(frame);
        // Keep the connection open. A buffering client must fail instead of hanging.
        res.setTimeout(2500, () => res.destroy());
    });
    server.listen(0, 'localhost');
    await once(server, 'listening');
    try {
        const client = new Client({
            appId: 'test',
            appSecret: randomBytes(16).toString('hex'),
            disableTokenCache: true,
            domain: `http://localhost:${(server.address() as AddressInfo).port}`,
        });
        const stream: Readable = await client.coworker.v1.sessionMessage.stream({
            path: { session_id: 's1', message_id: 'm1' },
        });
        let received = '';
        for await (const chunk of stream) {
            received += chunk.toString();
            if (received.includes('\n\n')) break;
        }
        expect(received).toBe(frame);
    } finally {
        response?.destroy();
        const closed = once(server, 'close');
        server.close();
        await closed;
    }
});
