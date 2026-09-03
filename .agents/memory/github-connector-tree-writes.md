---
name: GitHub connector tree writes
description: The authorized GitHub connector may reject Git tree creation even when reads and blob uploads succeed.
---

The GitHub connector can successfully read repository refs/commits and upload blob objects, while a subsequent `POST /git/trees` returns an HTML 403 from the connector proxy. Treat this as a connector/API-path limitation or transient provider rejection rather than a code failure.

**Why:** A binary-image sync succeeded through blobs, but the follow-up tree creation for text changes was rejected repeatedly with status 403 and an HTML response.

**How to apply:** Stop after a few distinct retries, report which local commit is current and which remote commit is confirmed, and use a different GitHub write path or retry in a later session rather than looping on the same tree request.