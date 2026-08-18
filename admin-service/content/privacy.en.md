<!-- 
  [TEMPLATED - REQUIRES LEGAL REVIEW]
  ⚠️ ATTENTION BUSINESS & LEGAL REVIEWERS:
  The following operational claims in this document are draft placeholders and must be verified:
  - "secure S3 storage buckets" (Confirm if Cloudflare R2 or AWS S3 is used)
  - "five (5) years" retention period (Confirm compliance with data retention policies)
  - "authorized financial auditing and support personnel" access controls (Confirm actual access roles)
-->
# Privacy Policy

**Last Updated:** July 12, 2026

Welcome to CropShip. We are committed to protecting your personal data and respecting your privacy. This Privacy Policy describes how we collect, use, store, share, and protect your information when you use our services.

## 1. Information We Collect

We collect information to provide, coordinate, and improve our services. This includes:

### A. Location Data
We collect precise or approximate location data from your mobile device to coordinate delivery pickups, drop-offs, and logistics routing. This data is collected when the app is running in the foreground or background.

### B. Account & Profile Data
We collect details provided during registration and profile updates, including your name, email address, phone number, and preferences.

### C. Device Data
We collect technical metadata from your device, including device identifiers (FCM tokens, installation IDs), operating system version, and crash logs.

### D. Payment Proof Screenshots (Manual Verification)
Because CropShip utilizes a manual payment verification system instead of an automated gateway, users are required to upload a screenshot of their transaction receipt (e.g., bank transfer confirmation or mobile wallet receipt) as proof of payment.
*   **What is collected:** The uploaded image file, transaction reference numbers visible in the screenshot, and upload timestamps.
*   **Storage & Protection:** These screenshot files are stored securely in dedicated, private Amazon S3 buckets.
*   **Access Controls:** Access is strictly restricted to authorized financial auditing and support personnel.
*   **Retention Period:** Payment proof screenshots are retained for five (5) years following transaction completion or until account deletion, in accordance with applicable tax and auditing regulations.

---

## 2. Usage Purposes

We use the collected data for the following purposes:
- **Location Data:** To calculate routes, coordinate supplier pickups, and update delivery statuses.
- **Account & Profile Data:** To manage your account, authenticate sessions, and communicate with you.
- **Device Data:** To send push notifications via Firebase and monitor system health.
- **Payment Screenshots:** To manually verify and credit account balances or approve orders.

---

## 3. Third-Party Sharing

We share relevant information with third-party service providers who assist us:
- **Google Maps / Places / Geocoding APIs:** To resolve coordinates, validate addresses, and render maps. No payment data is shared with Google.
- **Firebase (Google Cloud Messaging, Firebase Installations):** To deliver push notifications and manage device installation contexts.
- **Auditing & Regulatory Authorities:** If required by law, we may share payment proof logs with regulatory authorities under Egyptian jurisdiction.

---

## 4. User Rights

You have the following rights regarding your data:
- **Access:** Request a copy of the data we hold about you.
- **Erasure (Deletion):** Request the deletion of your account and associated data. Note that certain payment records must be retained under statutory requirements.
- **Portability:** Export your profile data in a structured, machine-readable format.
- **Inquiries:** Submit any requests or complaints to our support team at support@cropship.com.

---

## 5. GDPR & CCPA Compliance (Template)
*Disclaimer: The following section is a template requiring review by qualified legal counsel before production use.*

For users residing in the European Economic Area (EEA) or California:
- **Legal Basis for Processing:** We process your data based on contract fulfillment (facilitating deliveries), legitimate interests (fraud prevention on manual transfers), and your explicit consent.
- **Right to Erasure:** You may request the deletion of your profile data at any time.
- **Opt-Out of Sale:** CropShip does not sell, lease, or trade your personal data or uploaded payment screenshots to third parties.
