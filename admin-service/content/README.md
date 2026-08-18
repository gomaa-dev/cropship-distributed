# Legal Documents Content Guidelines

This folder contains the source markdown documents for the Legal Documents module served by the CropShip API.

---

## ⚠️ MANDATORY LEGAL REVIEW CHECKLIST

The following operational and legal claims are currently drafted as **plausible placeholders** based on standard practices, and **MUST** be verified and confirmed by business stakeholders before production deployment:

### 1. Privacy Policy Disclosures & Operational Claims:
- **Storage Location (Cloudflare R2 vs AWS S3):** Currently claims that payment proof screenshots are stored in "secure S3 buckets". Verify if this is Cloudflare R2 or AWS S3 and update the text accordingly.
- **Internal Access Policy:** Claims that screenshots are accessed "only by authorized financial auditing and support personnel". Verify if this access policy is documented and enforced.
- **Retention Period:** Claims that payment proof screenshots are retained for "five (5) years". Verify the exact statutory/company retention period requirement.
- **Third-Party APIs:** Discloses Google Maps/Places API and Firebase. Verify if any other third-party processors (e.g. analytical tools or hosting APIs) are in use and need disclosure.

### 2. Terms & Conditions & Payment Flow:
- **Payment Method Channels:** Currently mentions "third-party service (bank transfer/mobile wallet)". The actual specific payment channels (e.g., **InstaPay, Vodafone Cash, Bank Transfer**) must be explicitly listed in this section once finalized.
- **Approval Window:** Currently states **three (3) business days** for manual approval. Confirm the SLA with operations.
- **Governing Law:** Defaulted to **Arab Republic of Egypt** (courts of Cairo) as per default instructions. Confirm if this matches the registered corporate entity's jurisdiction.

---

## 🔒 Cache Invalidation Strategy

The served legal HTML documents are cached using Redis under the keys `legal:doc:${docName}:${langCode}` to optimize performance.
*   **Automatic Expiry:** The cache is configured with a **1-hour TTL**. Any content updates made directly to the markdown files will automatically propagate to all users within 1 hour.
*   **Immediate Deployment Invalidation:** For instant propagation of content updates, add a cache-bust step to the deployment pipeline to run the following Redis command:
    ```bash
    redis-cli KEYS "legal:doc:*" | xargs redis-cli DEL
    ```
