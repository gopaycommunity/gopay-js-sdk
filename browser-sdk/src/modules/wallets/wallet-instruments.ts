import { GoPayErrorCodes, GoPaySDKError } from '@gopay-internal/core';
import type { components } from '../../types/generated.js';

type ApplePayInput = components['schemas']['Apple-Pay-Input'];
type GooglePayInput = components['schemas']['Google-Pay-Input'];
type IntermediateSigningKey = NonNullable<
    GooglePayInput['intermediateSigningKey']
>;

/**
 * The shape the spec gives `intermediateSigningKey`: an object whose `signedKey` is a
 * string and whose `signatures` is a list of strings, both optional. Other members
 * pass through, as the spec allows them.
 */
function isIntermediateSigningKey(
    value: unknown,
): value is IntermediateSigningKey {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const { signedKey, signatures } = value as Record<string, unknown>;
    return (
        (signedKey === undefined || typeof signedKey === 'string') &&
        (signatures === undefined ||
            (Array.isArray(signatures) &&
                signatures.every((s) => typeof s === 'string')))
    );
}
// Omit browser_data — the browser SDK's chargePayment auto-collects and injects it.
type WalletChargeData = Omit<
    components['schemas']['Payment-Card-Charge-Data'],
    'browser_data'
>;

/** Raw `paymentData` object from `ApplePayPaymentToken.paymentData`. */
interface ApplePayPaymentData {
    data: string;
    signature: string;
    version: string;
    header: {
        ephemeralPublicKey: string;
        publicKeyHash: string;
        transactionId: string;
    };
}

/** Raw `paymentMethodData` from the Google Pay `PaymentData` response. */
interface GooglePayPaymentMethodData {
    tokenizationData: {
        /** JSON-encoded string — parsed internally. */
        token: string;
    };
}

/**
 * Build the `payment_instrument` charge payload from the Apple Pay token data
 * obtained in the `onpaymentauthorized` event.
 *
 * @param paymentData - `event.payment.token.paymentData` from the ApplePaySession.
 */
export function extractApplePayInstrument(
    paymentData: ApplePayPaymentData,
): WalletChargeData {
    const { data, signature, version, header } = paymentData;
    const input: ApplePayInput = {
        input_type: 'APPLE_PAY',
        data,
        signature,
        version,
        header,
    };
    return {
        payment_instrument: 'PAYMENT_CARD',
        input,
    };
}

/**
 * Build the `payment_instrument` charge payload from the Google Pay `PaymentData`
 * obtained from `PaymentsClient.loadPaymentData()`.
 *
 * @param paymentMethodData - `paymentData.paymentMethodData` from the Google Pay response.
 */
export function extractGooglePayInstrument(
    paymentMethodData: GooglePayPaymentMethodData,
): WalletChargeData {
    let parsed: unknown;
    try {
        parsed = JSON.parse(paymentMethodData.tokenizationData.token);
    } catch {
        throw new GoPaySDKError(
            '[GoPayBrowserSDK] Google Pay: failed to parse payment token.',
            { errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR },
        );
    }
    // Valid JSON is not necessarily an object: `null`, a number or a string
    // would otherwise escape below as a raw TypeError instead of a GoPaySDKError.
    if (typeof parsed !== 'object' || parsed === null) {
        throw new GoPaySDKError(
            '[GoPayBrowserSDK] Google Pay: payment token is not a JSON object.',
            { errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR },
        );
    }
    const tokenData = parsed as {
        protocolVersion?: unknown;
        signature?: unknown;
        intermediateSigningKey?: unknown;
        signedMessage?: unknown;
    };

    // The API requires all three; a token without one would only come back as a 400
    // from the charge, after the customer has already confirmed the Google Pay sheet.
    const {
        protocolVersion,
        signature,
        signedMessage,
        intermediateSigningKey,
    } = tokenData;
    if (
        typeof protocolVersion !== 'string' ||
        protocolVersion === '' ||
        typeof signature !== 'string' ||
        signature === '' ||
        typeof signedMessage !== 'string' ||
        signedMessage === ''
    ) {
        throw new GoPaySDKError(
            '[GoPayBrowserSDK] Google Pay: payment token lacks protocolVersion, signature or signedMessage.',
            { errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR },
        );
    }
    // Optional, but it goes into the charge body as it is, so it is checked like the rest.
    if (
        intermediateSigningKey !== undefined &&
        !isIntermediateSigningKey(intermediateSigningKey)
    ) {
        throw new GoPaySDKError(
            '[GoPayBrowserSDK] Google Pay: payment token has a malformed intermediateSigningKey.',
            { errorCode: GoPayErrorCodes.WALLET_BUTTON_ERROR },
        );
    }

    const input: GooglePayInput = {
        input_type: 'GOOGLE_PAY',
        protocolVersion,
        signature,
        ...(intermediateSigningKey === undefined
            ? {}
            : { intermediateSigningKey }),
        signedMessage,
    };
    return {
        payment_instrument: 'PAYMENT_CARD',
        input,
    };
}
