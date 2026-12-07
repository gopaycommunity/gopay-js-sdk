import { describe, expect, it } from 'vitest';
import { GoPayErrorCodes, GoPaySDKError } from '../../src/errors.js';
import {
    extractApplePayInstrument,
    extractGooglePayInstrument,
} from '../../src/modules/wallets/wallet-instruments.js';

const applePayData = {
    data: 'V7OcjttPJnUJaQH7x7OjbIeZSINuc==',
    signature: 'MIAGCSqGSIb3DQEHAqCAM==',
    version: 'EC_v1',
    header: {
        ephemeralPublicKey: 'MFkwEwYHKoZIzj==',
        publicKeyHash: 'L6vppo38t31Q/9npxRy/xbA1+cs13h1LV+pMO/FYwvo=',
        transactionId: '4f4fac7a1a6a8ba2c0e8c5',
    },
};

describe('extractApplePayInstrument()', () => {
    it('sets payment_instrument to PAYMENT_CARD', () => {
        const result = extractApplePayInstrument(applePayData);
        expect(result.payment_instrument).toBe('PAYMENT_CARD');
    });

    it('sets input_type to APPLE_PAY', () => {
        const result = extractApplePayInstrument(applePayData);
        expect(result.input?.input_type).toBe('APPLE_PAY');
    });

    it('forwards data, signature, version, and header fields', () => {
        const result = extractApplePayInstrument(applePayData);
        const input = result.input as typeof applePayData & {
            input_type: string;
        };
        expect(input.data).toBe(applePayData.data);
        expect(input.signature).toBe(applePayData.signature);
        expect(input.version).toBe(applePayData.version);
        expect(input.header).toEqual(applePayData.header);
    });
});

describe('extractGooglePayInstrument()', () => {
    it('sets payment_instrument to PAYMENT_CARD', () => {
        const token = JSON.stringify({
            protocolVersion: 'ECv2',
            signature: 'sig==',
            signedMessage: '{"encryptedMessage":"enc=="}',
        });
        const result = extractGooglePayInstrument({
            tokenizationData: { token },
        });
        expect(result.payment_instrument).toBe('PAYMENT_CARD');
    });

    it('sets input_type to GOOGLE_PAY', () => {
        const token = JSON.stringify({
            protocolVersion: 'ECv2',
            signature: 'sig==',
            signedMessage: '{"encryptedMessage":"enc=="}',
        });
        const result = extractGooglePayInstrument({
            tokenizationData: { token },
        });
        expect(result.input?.input_type).toBe('GOOGLE_PAY');
    });

    it('forwards protocolVersion, signature, and signedMessage', () => {
        const tokenData = {
            protocolVersion: 'ECv2',
            signature: 'sig==',
            signedMessage: '{"encryptedMessage":"enc=="}',
        };
        const result = extractGooglePayInstrument({
            tokenizationData: { token: JSON.stringify(tokenData) },
        });
        const input = result.input as Record<string, unknown>;
        expect(input.protocolVersion).toBe('ECv2');
        expect(input.signature).toBe('sig==');
        expect(input.signedMessage).toBe('{"encryptedMessage":"enc=="}');
    });

    it('includes intermediateSigningKey when present in token', () => {
        const tokenData = {
            protocolVersion: 'ECv2',
            signature: 'sig==',
            intermediateSigningKey: {
                signedKey: '{"keyValue":"key=="}',
                signatures: ['isig=='],
            },
            signedMessage: '{"encryptedMessage":"enc=="}',
        };
        const result = extractGooglePayInstrument({
            tokenizationData: { token: JSON.stringify(tokenData) },
        });
        const input = result.input as Record<string, unknown>;
        expect(input.intermediateSigningKey).toEqual(
            tokenData.intermediateSigningKey,
        );
    });

    it('omits intermediateSigningKey when absent from token', () => {
        const tokenData = {
            protocolVersion: 'ECv1',
            signature: 'sig==',
            signedMessage: '{"encryptedMessage":"enc=="}',
        };
        const result = extractGooglePayInstrument({
            tokenizationData: { token: JSON.stringify(tokenData) },
        });
        const input = result.input as Record<string, unknown>;
        expect('intermediateSigningKey' in input).toBe(false);
    });

    it('throws GoPaySDKError with WALLET_BUTTON_ERROR when token is not valid JSON', () => {
        expect(() =>
            extractGooglePayInstrument({
                tokenizationData: { token: 'not-json' },
            }),
        ).toThrow(GoPaySDKError);
        expect(() =>
            extractGooglePayInstrument({
                tokenizationData: { token: 'not-json' },
            }),
        ).toThrow(
            expect.objectContaining({
                errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR,
            }),
        );
    });

    it.each(['protocolVersion', 'signature', 'signedMessage'])(
        'throws WALLET_BUTTON_ERROR when the token lacks %s, which the API requires',
        (field) => {
            const tokenData: Record<string, unknown> = {
                protocolVersion: 'ECv2',
                signature: 'sig==',
                signedMessage: '{"encryptedMessage":"enc=="}',
            };
            delete tokenData[field];
            expect(() =>
                extractGooglePayInstrument({
                    tokenizationData: { token: JSON.stringify(tokenData) },
                }),
            ).toThrow(
                expect.objectContaining({
                    errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR,
                }),
            );
        },
    );

    it.each(['protocolVersion', 'signature', 'signedMessage'])(
        'throws WALLET_BUTTON_ERROR when %s is an empty string',
        (field) => {
            const tokenData: Record<string, unknown> = {
                protocolVersion: 'ECv2',
                signature: 'sig==',
                signedMessage: '{"encryptedMessage":"enc=="}',
                [field]: '',
            };
            expect(() =>
                extractGooglePayInstrument({
                    tokenizationData: { token: JSON.stringify(tokenData) },
                }),
            ).toThrow(
                expect.objectContaining({
                    errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR,
                }),
            );
        },
    );

    it.each([
        ['a string', 'key'],
        ['null', null],
        ['an array', ['key']],
        ['a signedKey that is not a string', { signedKey: 1 }],
        ['signatures that are not a list', { signatures: 'isig==' }],
        ['a signature that is not a string', { signatures: ['isig==', 2] }],
    ])(
        'throws WALLET_BUTTON_ERROR when intermediateSigningKey is %s',
        (_, intermediateSigningKey) => {
            const token = JSON.stringify({
                protocolVersion: 'ECv2',
                signature: 'sig==',
                intermediateSigningKey,
                signedMessage: '{"encryptedMessage":"enc=="}',
            });
            expect(() =>
                extractGooglePayInstrument({ tokenizationData: { token } }),
            ).toThrow(
                expect.objectContaining({
                    errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR,
                }),
            );
        },
    );

    it('passes an intermediateSigningKey with only some members, or extra ones, through unchanged', () => {
        // The spec makes both members optional and allows others.
        const intermediateSigningKey = {
            signedKey: '{"keyValue":"key=="}',
            future: { kept: true },
        };
        const result = extractGooglePayInstrument({
            tokenizationData: {
                token: JSON.stringify({
                    protocolVersion: 'ECv2',
                    signature: 'sig==',
                    intermediateSigningKey,
                    signedMessage: '{"encryptedMessage":"enc=="}',
                }),
            },
        });
        const input = result.input as Record<string, unknown>;
        expect(input.intermediateSigningKey).toEqual(intermediateSigningKey);
    });

    it.each(['null', '42', '"ECv2"'])(
        'throws GoPaySDKError, not a TypeError, when the token parses to %s',
        (token) => {
            expect(() =>
                extractGooglePayInstrument({ tokenizationData: { token } }),
            ).toThrow(
                expect.objectContaining({
                    name: GoPaySDKError.name,
                    errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR,
                }),
            );
        },
    );
});
