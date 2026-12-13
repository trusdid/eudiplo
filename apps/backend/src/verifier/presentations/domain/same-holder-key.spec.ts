import { describe, expect, it } from "vitest";
import { holderKeyViolation } from "./same-holder-key.js";

describe("holderKeyViolation", () => {
    it("accepts credentials that are bound to one key", () => {
        expect(
            holderKeyViolation([
                { credentialId: "primary", thumbprint: "a" },
                { credentialId: "email", thumbprint: "a" },
                { credentialId: "email", thumbprint: "a" },
            ]),
        ).toBeUndefined();
    });

    it("accepts a single credential and an empty response", () => {
        expect(
            holderKeyViolation([{ credentialId: "pid", thumbprint: "a" }]),
        ).toBeUndefined();
        expect(holderKeyViolation([])).toBeUndefined();
    });

    it("names the credentials that are bound to another key than the first", () => {
        const violation = holderKeyViolation([
            { credentialId: "primary", thumbprint: "a" },
            { credentialId: "identity", thumbprint: "b" },
            { credentialId: "email", thumbprint: "a" },
            { credentialId: "phone", thumbprint: "c" },
        ]);
        expect(violation?.details).toEqual({
            differentHolderKeys: ["identity", "phone"],
        });
        expect(violation?.message).toContain('"primary"');
    });

    it("refuses a credential whose holder key is not known", () => {
        const violation = holderKeyViolation([
            { credentialId: "primary", thumbprint: "a" },
            { credentialId: "mdl" },
        ]);
        expect(violation?.details).toEqual({ differentHolderKeys: ["mdl"] });
        expect(violation?.message).toContain("without a holder key");
    });

    it("refuses a single credential whose holder key is not known", () => {
        expect(holderKeyViolation([{ credentialId: "mdl" }])?.details).toEqual({
            differentHolderKeys: ["mdl"],
        });
    });
});
