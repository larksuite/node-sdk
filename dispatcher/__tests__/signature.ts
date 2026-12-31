import crypto from 'crypto';
import RequestHandle from '../request-handle';

const logger = {
    error: jest.fn(),
    warn: jest.fn(),
    info: jest.fn(),
    debug: jest.fn(),
    trace: jest.fn(),
};

const timestamp = '1700000000';
const nonce = 'nonce-fixture';

// Mirrors the adaptors: headers live on the prototype, so they are not part of the signed body.
function request(body: object, signature: unknown) {
    return Object.assign(
        Object.create({
            headers: {
                'x-lark-request-timestamp': timestamp,
                'x-lark-request-nonce': nonce,
                'x-lark-signature': signature,
            },
        }),
        body
    );
}

function sign(algorithm: string, secret: string, body: object) {
    return crypto
        .createHash(algorithm)
        .update(timestamp + nonce + secret + JSON.stringify(body))
        .digest('hex');
}

describe('request signature verification', () => {
    afterEach(() => jest.restoreAllMocks());

    describe.each([
        [
            'encryptKey (sha256)',
            { encryptKey: 'key-fixture' },
            'sha256',
            'key-fixture',
            { schema: '2.0', header: { event_type: 'x' } },
        ],
        [
            'card verificationToken (sha1)',
            { verificationToken: 'token-fixture' },
            'sha1',
            'token-fixture',
            { action: { value: 1 } },
        ],
    ])('%s', (_name, options, algorithm, secret, body) => {
        const handle = () => new RequestHandle({ ...options, logger });
        const check = (data: any) =>
            'schema' in body
                ? handle().checkIsEventValidated(data)
                : handle().checkIsCardEventValidated(data);

        test('accepts a correct signature, rejects the rest', () => {
            const good = sign(algorithm, secret, body);
            expect(check(request(body, good))).toBe(true);
            for (const bad of [
                undefined,
                '',
                'abc',
                good.slice(1),
                `${good}0`,
                [good],
                123,
            ]) {
                expect(check(request(body, bad))).toBe(false);
            }
        });

        test('compares signatures with crypto.timingSafeEqual', () => {
            const spy = jest.spyOn(crypto, 'timingSafeEqual');
            check(request(body, sign(algorithm, secret, body)));
            expect(spy).toHaveBeenCalledTimes(1);
        });
    });
});
