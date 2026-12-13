# This fork

`trusdid/eudiplo` is a fork of `EUDIPLO/eudiplo`. Two workflows are added here and are not for upstream:
`.github/workflows/secret-scan.yml` and `.github/workflows/security-review.yml` (bqtrust-home, ADR-0203 and ADR-0206).

Both run on `pull_request_target`, which an Actions policy of this repository allows for these two files.

One change of the product is made here first: the presentation setting `requireSameHolderKey` (PresentationConfig v7), which refuses a response whose credentials are not all bound to one holder key (bqtrust-home, ADR-0213). It is written to the rules of upstream, so that it can be proposed there.
