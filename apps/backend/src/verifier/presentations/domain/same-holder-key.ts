import type { IncompletePresentation } from "./dcql-claim-policy.js";

/** The holder key of one presented credential, when the format reports it. */
export interface PresentedHolderKey {
    credentialId: string;
    /** RFC 7638 thumbprint (SHA-256) of the key the presentation is bound to. */
    thumbprint?: string;
}

/**
 * The violation of a presentation whose credentials are not all bound to one
 * holder key, or undefined when they are.
 *
 * Each credential of a response proves possession of its own key. That does
 * not show that the credentials belong together: a wallet that controls two
 * keys can answer one request with the credentials of two holders. A
 * presentation configuration that combines the claims of several credentials
 * into one identity opts in to this check (`requireSameHolderKey`).
 *
 * A credential whose format reports no holder key fails the check: without
 * the key nothing shows that it belongs to the others.
 */
export function holderKeyViolation(
    presented: readonly PresentedHolderKey[],
): IncompletePresentation | undefined {
    const unbound = presented
        .filter(({ thumbprint }) => !thumbprint)
        .map(({ credentialId }) => credentialId);
    if (unbound.length > 0) {
        const ids = [...new Set(unbound)];
        return {
            message: `Credentials without a holder key that can be compared: ${ids.join(", ")}. This presentation requires all credentials to be bound to the same holder key.`,
            details: { differentHolderKeys: ids },
        };
    }
    const first = presented[0]?.thumbprint;
    const other = presented
        .filter(({ thumbprint }) => thumbprint !== first)
        .map(({ credentialId }) => credentialId);
    if (other.length === 0) {
        return undefined;
    }
    const ids = [...new Set(other)];
    return {
        message: `Credentials bound to another holder key than "${presented[0].credentialId}": ${ids.join(", ")}. This presentation requires all credentials to be bound to the same holder key.`,
        details: { differentHolderKeys: ids },
    };
}
