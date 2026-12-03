import {
    createHttpClient,
    GoPayErrorCodes,
    GoPayHTTPError,
    GoPaySDKError,
    SDK_ACCEPT_HEADER,
} from '@gopay-internal/core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
    collectBrowserData,
    fetchBrowserData,
} from '../../src/modules/payments/browser-data.js';

describe('collectBrowserData()', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('throws INVALID_CONFIG when navigator is undefined', () => {
        vi.stubGlobal('navigator', undefined);
        expect(() => collectBrowserData()).toThrow(GoPaySDKError);
        expect(() => collectBrowserData()).toThrow(
            expect.objectContaining({
                errorCode: GoPayErrorCodes.INVALID_CONFIG,
            }),
        );
    });

    it('sets javascript_enabled to true', () => {
        const data = collectBrowserData();
        expect(data.javascript_enabled).toBe(true);
    });

    it('reads language from navigator.language', () => {
        vi.stubGlobal('navigator', {
            ...navigator,
            language: 'cs-CZ',
            userAgent: 'Agent',
        });
        expect(collectBrowserData().language).toBe('cs-CZ');
    });

    it('reads user_agent from navigator.userAgent', () => {
        vi.stubGlobal('navigator', {
            language: 'en',
            userAgent: 'TestBrowser/3.0',
        });
        expect(collectBrowserData().user_agent).toBe('TestBrowser/3.0');
    });

    it('returns timezone offset as a number', () => {
        expect(typeof collectBrowserData().timezone).toBe('number');
    });

    it('includes screen dimensions when screen is available', () => {
        const data = collectBrowserData();
        expect(typeof data.screen_width).toBe('number');
        expect(typeof data.screen_height).toBe('number');
        expect(typeof data.color_depth).toBe('number');
    });

    it('throws INVALID_CONFIG when screen is undefined', () => {
        vi.stubGlobal('screen', undefined);
        expect(() => collectBrowserData()).toThrow(GoPaySDKError);
        expect(() => collectBrowserData()).toThrow(
            expect.objectContaining({
                errorCode: GoPayErrorCodes.INVALID_CONFIG,
            }),
        );
    });

    describe('accept_header', () => {
        it('is a JSON-encoded object with accept, accept-encoding and accept-language', () => {
            const parsed = JSON.parse(collectBrowserData().accept_header);
            expect(Object.keys(parsed).sort()).toEqual([
                'accept',
                'accept-encoding',
                'accept-language',
            ]);
        });

        it('reports the Accept header the SDK sends on its own requests', () => {
            const parsed = JSON.parse(collectBrowserData().accept_header);
            expect(parsed.accept).toBe('application/json');
            expect(parsed.accept).toBe(SDK_ACCEPT_HEADER);
        });

        it('derives accept-language from navigator.languages with q-values', () => {
            vi.stubGlobal('navigator', {
                language: 'cs-CZ',
                languages: ['cs-CZ', 'cs', 'en'],
                userAgent: 'Agent',
            });
            const parsed = JSON.parse(collectBrowserData().accept_header);
            expect(parsed['accept-language']).toBe('cs-CZ,cs;q=0.9,en;q=0.8');
        });

        it('falls back to navigator.language when navigator.languages is unavailable', () => {
            vi.stubGlobal('navigator', {
                language: 'cs-CZ',
                userAgent: 'Agent',
            });
            const parsed = JSON.parse(collectBrowserData().accept_header);
            expect(parsed['accept-language']).toBe('cs-CZ');
        });

        it('never emits a q-value below 0.1', () => {
            const languages = Array.from({ length: 12 }, (_, i) => `l${i}`);
            vi.stubGlobal('navigator', {
                language: 'l0',
                languages,
                userAgent: 'Agent',
            });
            const parsed = JSON.parse(collectBrowserData().accept_header);
            expect(parsed['accept-language'].endsWith('l11;q=0.1')).toBe(true);
        });

        it('reports the documented accept-encoding approximation', () => {
            const parsed = JSON.parse(collectBrowserData().accept_header);
            expect(parsed['accept-encoding']).toBe('gzip, deflate, br, zstd');
        });
    });
});

describe('fetchBrowserData()', () => {
    const makeResponse = (data: unknown, status = 200) =>
        new Response(JSON.stringify(data), {
            status,
            headers: { 'content-type': 'application/json' },
        });

    const DETECTED = {
        ip: '192.0.2.42',
        user_agent: 'Real/1.0 (as seen by the API)',
        accept_header: '{"accept":"application/json"}',
    };

    let fetchMock: ReturnType<typeof vi.fn>;
    let client: ReturnType<typeof createHttpClient>;

    beforeEach(() => {
        fetchMock = vi.fn().mockResolvedValue(makeResponse(DETECTED));
        vi.stubGlobal('fetch', fetchMock);
        client = createHttpClient({
            baseUrl: 'https://example.com',
            shareableKey: 'pk_test',
        });
        client.setClientId('cid_test');
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it('GETs /cards/browser-data and merges the response over the local fields', async () => {
        vi.stubGlobal('navigator', {
            language: 'cs-CZ',
            userAgent: 'LocalGuess/9.9',
        });

        let capturedReq!: Request;
        fetchMock.mockImplementation(async (req: Request) => {
            capturedReq = req;
            return makeResponse(DETECTED);
        });

        const data = await fetchBrowserData(client);

        expect(capturedReq.method).toBe('GET');
        expect(capturedReq.url).toBe('https://example.com/cards/browser-data');
        // the endpoint is authoritative for all three connection fields
        expect(data.ip).toBe(DETECTED.ip);
        expect(data.user_agent).toBe(DETECTED.user_agent);
        expect(data.accept_header).toBe(DETECTED.accept_header);
        // locally readable fields survive
        expect(data.language).toBe('cs-CZ');
        expect(data.javascript_enabled).toBe(true);
    });

    it('keeps the local user_agent and accept_header when the API leaves them out', async () => {
        // The spec makes both optional: the API omits a header the request did
        // not carry. Rejecting that answer would fail the charge it precedes.
        vi.stubGlobal('navigator', {
            language: 'cs-CZ',
            userAgent: 'LocalGuess/9.9',
        });
        fetchMock.mockResolvedValue(makeResponse({ ip: DETECTED.ip }));

        const data = await fetchBrowserData(client);

        expect(data.ip).toBe(DETECTED.ip);
        expect(data.user_agent).toBe('LocalGuess/9.9');
        expect(JSON.parse(data.accept_header)).toHaveProperty(
            'accept',
            SDK_ACCEPT_HEADER,
        );
    });

    it.each([
        ['no ip', { user_agent: 'x', accept_header: '{}' }],
        ['an empty ip', { ...DETECTED, ip: '' }],
        ['a user_agent that is not a string', { ...DETECTED, user_agent: 1 }],
        ['an accept_header that is null', { ...DETECTED, accept_header: null }],
    ])('rejects an answer with %s as NETWORK_ERROR', async (_, body) => {
        fetchMock.mockResolvedValue(makeResponse(body));

        const err = await fetchBrowserData(client).catch((e: unknown) => e);

        expect(err).toBeInstanceOf(GoPaySDKError);
        expect((err as GoPaySDKError).errorCode).toBe(
            GoPayErrorCodes.NETWORK_ERROR,
        );
    });

    it('authenticates with the shareable key, not a stored payment token', async () => {
        // The endpoint is secured by shareable_key alone — a Bearer token from
        // attachPayment() would be rejected.
        client.setToken({
            access_token: 'payment-scoped-jwt',
            expires_in: 900,
            token_type: 'bearer',
        });

        let capturedReq!: Request;
        fetchMock.mockImplementation(async (req: Request) => {
            capturedReq = req;
            return makeResponse(DETECTED);
        });

        await fetchBrowserData(client);

        expect(capturedReq.headers.get('Authorization')).toBe(
            `Basic ${globalThis.btoa('cid_test:pk_test')}`,
        );
    });

    it('still fetches where AbortSignal.timeout/any are unavailable', async () => {
        // ES2020 baseline + a CDN bundle: these statics are newer than the
        // browsers this SDK can land in, and a TypeError here would take every
        // card charge down with it.
        const realTimeout = AbortSignal.timeout;
        const realAny = AbortSignal.any;
        // biome-ignore lint/suspicious/noExplicitAny: simulating an older engine
        (AbortSignal as any).timeout = undefined;
        // biome-ignore lint/suspicious/noExplicitAny: simulating an older engine
        (AbortSignal as any).any = undefined;
        try {
            fetchMock.mockResolvedValue(makeResponse(DETECTED));
            const data = await fetchBrowserData(client);
            expect(data.ip).toBe(DETECTED.ip);
        } finally {
            AbortSignal.timeout = realTimeout;
            AbortSignal.any = realAny;
        }
    });

    it('forwards a caller abort by hand on an older engine', async () => {
        const realTimeout = AbortSignal.timeout;
        const realAny = AbortSignal.any;
        // biome-ignore lint/suspicious/noExplicitAny: simulating an older engine
        (AbortSignal as any).timeout = undefined;
        // biome-ignore lint/suspicious/noExplicitAny: simulating an older engine
        (AbortSignal as any).any = undefined;
        try {
            const controller = new AbortController();
            let capturedReq!: Request;
            let releaseFetch!: (r: Response) => void;
            fetchMock.mockImplementation(async (req: Request) => {
                capturedReq = req;
                return new Promise<Response>((res) => {
                    releaseFetch = res;
                });
            });

            const pending = fetchBrowserData(client, {
                signal: controller.signal,
            });
            await new Promise((r) => setTimeout(r, 0));

            expect(capturedReq.signal.aborted).toBe(false);
            // while the request is in flight, the caller's abort reaches it
            controller.abort();
            expect(capturedReq.signal.aborted).toBe(true);

            releaseFetch(makeResponse(DETECTED));
            await pending.catch(() => {});
        } finally {
            AbortSignal.timeout = realTimeout;
            AbortSignal.any = realAny;
        }
    });

    it('times out a response whose body never completes', async () => {
        // fetch() resolves on headers, so the timeout has to outlive them —
        // otherwise a stalled body hangs the charge that follows. Exercised on
        // the legacy path, where the timer is ours to clear.
        const realTimeout = AbortSignal.timeout;
        const realAny = AbortSignal.any;
        // biome-ignore lint/suspicious/noExplicitAny: simulating an older engine
        (AbortSignal as any).timeout = undefined;
        // biome-ignore lint/suspicious/noExplicitAny: simulating an older engine
        (AbortSignal as any).any = undefined;
        vi.useFakeTimers();
        try {
            fetchMock.mockImplementation(
                async (req: Request) =>
                    ({
                        ok: true,
                        status: 200,
                        // a real body stream errors when the signal aborts
                        json: () =>
                            new Promise((_resolve, reject) => {
                                req.signal.addEventListener('abort', () =>
                                    reject(
                                        new DOMException(
                                            'Aborted',
                                            'AbortError',
                                        ),
                                    ),
                                );
                            }),
                    }) as unknown as Response,
            );

            const pending = fetchBrowserData(client).catch(
                (e: unknown) => e as Error,
            );
            // BROWSER_DATA_TIMEOUT_MS is 10s
            await vi.advanceTimersByTimeAsync(10_001);

            // Our own timer fired, on the legacy path as an AbortError from the
            // body: reported as the timeout it is, as the client reports its own.
            expect(await pending).toMatchObject({
                errorCode: GoPayErrorCodes.NETWORK_TIMEOUT,
            });
        } finally {
            vi.useRealTimers();
            AbortSignal.timeout = realTimeout;
            AbortSignal.any = realAny;
        }
    });

    it('throws INVALID_CONFIG when no shareable key is configured', async () => {
        const keyless = createHttpClient({ baseUrl: 'https://example.com' });
        const err = await fetchBrowserData(keyless).catch((e: unknown) => e);

        expect(err).toBeInstanceOf(GoPaySDKError);
        expect((err as GoPaySDKError).errorCode).toBe(
            GoPayErrorCodes.INVALID_CONFIG,
        );
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it('forwards the abort signal to the request', async () => {
        const controller = new AbortController();
        let capturedReq!: Request;
        fetchMock.mockImplementation(async (req: Request) => {
            capturedReq = req;
            return makeResponse(DETECTED);
        });

        await fetchBrowserData(client, { signal: controller.signal });

        expect(capturedReq.signal.aborted).toBe(false);
        // aborting the caller's controller must reach the in-flight request,
        // which is how unmount() cancels the fetch that precedes a charge
        controller.abort();
        expect(capturedReq.signal.aborted).toBe(true);
    });

    it('puts method and endpoint on the HTTP error, like every other failure', async () => {
        // This request bypasses the shared client deliberately, so the request
        // context the client would have attached has to be supplied here or
        // this is the one error that reaches onError without it.
        fetchMock.mockResolvedValue(makeResponse({ error: 'nope' }, 500));

        const err = await fetchBrowserData(client).catch((e: unknown) => e);

        expect(err).toBeInstanceOf(GoPayHTTPError);
        expect((err as GoPayHTTPError).status).toBe(500);
        expect((err as GoPayHTTPError).method).toBe('GET');
        expect((err as GoPayHTTPError).endpoint).toBe('/cards/browser-data');
    });
});

describe('fetchBrowserData() is timed like every other call', () => {
    const makeResponse = (data: unknown, status = 200) =>
        new Response(JSON.stringify(data), {
            status,
            headers: { 'content-type': 'application/json' },
        });

    const DETECTED = {
        ip: '192.0.2.42',
        user_agent: 'Real/1.0',
        accept_header: '{"accept":"application/json"}',
    };

    let telemetry: {
        apiCall: ReturnType<typeof vi.fn>;
        error: ReturnType<typeof vi.fn>;
    };

    const makeClient = (fetchImpl: ReturnType<typeof vi.fn>) => {
        vi.stubGlobal('fetch', fetchImpl);
        const client = createHttpClient(
            { baseUrl: 'https://example.com', shareableKey: 'pk_test' },
            undefined,
            telemetry as never,
        );
        client.setClientId('cid_test');
        return client;
    };

    beforeEach(() => {
        telemetry = { apiCall: vi.fn(), error: vi.fn() };
    });

    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it('records the call, which the shared client cannot do for it', async () => {
        // It bypasses the verb methods on purpose (their 401 handling would
        // clear the token store mid-charge), and therefore bypassed their
        // timing too — leaving it the one SDK request no event described.
        await fetchBrowserData(
            makeClient(vi.fn().mockResolvedValue(makeResponse(DETECTED))),
        );

        expect(telemetry.apiCall).toHaveBeenCalledOnce();
        expect(telemetry.apiCall.mock.calls[0]?.[0]).toMatchObject({
            method: 'GET',
            endpoint: '/cards/browser-data',
            statusCode: 200,
        });
    });

    it('records the tolerated 404, which is the whole reason this matters', async () => {
        // Sandbox answers 404 and the SDK carries on with the locally readable
        // fields. Tolerated, so it reaches neither the merchant's onError nor
        // a rejected promise — without a record it is invisible everywhere.
        const client = makeClient(
            vi.fn().mockResolvedValue(makeResponse({ err: 'nope' }, 404)),
        );

        await expect(fetchBrowserData(client)).rejects.toThrow();

        expect(telemetry.apiCall.mock.calls[0]?.[0]).toMatchObject({
            endpoint: '/cards/browser-data',
            statusCode: 404,
        });
    });

    it('records a null status when the request produced no response at all', async () => {
        const client = makeClient(
            vi.fn().mockRejectedValue(new Error('network down')),
        );

        await expect(fetchBrowserData(client)).rejects.toThrow();

        expect(telemetry.apiCall.mock.calls[0]?.[0]).toMatchObject({
            endpoint: '/cards/browser-data',
            statusCode: null,
        });
    });
});
