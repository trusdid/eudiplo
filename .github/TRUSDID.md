# This fork

`trusdid/eudiplo` is a fork of `EUDIPLO/eudiplo`. Three workflows are added here and are not for upstream:
`.github/workflows/secret-scan.yml` and `.github/workflows/security-review.yml` (bqtrust-home, ADR-0203 and ADR-0206), and `.github/workflows/lab-image.yml`.

Both run on `pull_request_target`, which an Actions policy of this repository allows for these two files.

One change of the product is made here first: the presentation setting `requireSameHolderKey` (PresentationConfig v7), which refuses a response whose credentials are not all bound to one holder key (bqtrust-home, ADR-0213). It is written to the rules of upstream, so that it can be proposed there.

The lab of trusdid runs an image built from this fork. The workflow **Lab image**, started by hand on `main`, builds the backend image for `linux/arm64` and publishes it as a pre-release `lab-<commit>` with the image as a tar file and its SHA-256. It pushes nothing to a registry. The workflow **Versioned Release** of upstream fails here on every push to `main`: this fork may not publish the images and packages of upstream.
