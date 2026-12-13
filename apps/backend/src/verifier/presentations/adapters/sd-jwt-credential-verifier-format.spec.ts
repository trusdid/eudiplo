import { calculateJwkThumbprint } from "jose";
import { describe, expect, it, vi } from "vitest";
import { SdJwtCredentialVerifierFormat } from "./sd-jwt-credential-verifier-format.js";

const jwk = {
    kty: "EC",
    crv: "P-256",
    x: "f83OJ3D2xF1Bg8vub9tLe1gHMzV76e8Tus9uPHvRVEU",
    y: "x_FEzRu9m36HLN_tue659LNpXW6pCyStikYjKIWI5a0",
};

function verifyWith(result: Record<string, unknown>) {
    const verifier = { verify: vi.fn().mockResolvedValue(result) };
    const logger = { setContext: vi.fn(), trace: vi.fn(), debug: vi.fn() };
    return new SdJwtCredentialVerifierFormat(
        verifier as any,
        logger as any,
    ).verify("vp", {
        credentialId: "pid",
        binding: {
            protocol: "openid4vp",
            sessionId: "session",
            useDcApi: false,
            sessionNonce: "nonce",
            sessionClientId: "client",
        },
        options: {},
        claims: undefined,
        claimSets: undefined,
    } as any);
}

describe("SdJwtCredentialVerifierFormat holder key", () => {
    it("reports the thumbprint of the key that the verified key binding used", async () => {
        const result = await verifyWith({
            payload: { given_name: "Erika", cnf: { jwk } },
            kb: { payload: { nonce: "nonce" } },
        });

        expect(result).toMatchObject({
            verified: true,
            holderKeyThumbprint: await calculateJwkThumbprint(jwk, "sha256"),
        });
    });

    it("reports no holder key without a verified key binding", async () => {
        const result = await verifyWith({
            payload: { given_name: "Erika", cnf: { jwk } },
        });

        expect(result).toMatchObject({ verified: true });
        expect(
            (result as { holderKeyThumbprint?: string }).holderKeyThumbprint,
        ).toBeUndefined();
    });

    it("reports no holder key for a key that has no thumbprint", async () => {
        const result = await verifyWith({
            payload: { given_name: "Erika", cnf: { jwk: {} } },
            kb: { payload: { nonce: "nonce" } },
        });

        expect(
            (result as { holderKeyThumbprint?: string }).holderKeyThumbprint,
        ).toBeUndefined();
    });
});
