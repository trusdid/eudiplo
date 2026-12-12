# This fork

`trusdid/eudiplo` is a fork of `EUDIPLO/eudiplo`. Two workflows are added here and are not for upstream:
`.github/workflows/secret-scan.yml` and `.github/workflows/security-review.yml` (bqtrust-home, ADR-0203 and ADR-0206).

Both run on `pull_request_target`, which an Actions policy of this repository allows for these two files.
