import { BadRequestException } from "@nestjs/common";
import type { IncompletePresentation } from "../domain/dcql-claim-policy.js";

/**
 * Exception thrown when a presentation response does not satisfy the DCQL query requirements.
 * This includes missing credentials, missing claims, claims without a requested value,
 * unsatisfied credential sets, or credentials that are not bound to one holder key
 * when the configuration requires that.
 */
export class IncompletePresentationException extends BadRequestException {
    constructor(
        message: string,
        public readonly details?: IncompletePresentation["details"],
        /** Stable failure code for the session outcome (e.g. `claim_value_mismatch`). */
        public readonly code?: string,
    ) {
        super({
            message,
            error: "Incomplete Presentation",
            details,
        });
    }
}
