# Reduce certificate warnings and safely add Cloudflare

## Goal and limits
Add your own Cloudflare proxy in front of `rubiconmed.us` while keeping the website hosted on Lovable and preserving email, forms, and downloads.

Cloudflare replaces the publicly exposed hosting address with shared addresses on its global network. **It does not guarantee a US address, US-only traffic, or elimination of workplace certificate warnings.** Treat this as an optional delivery improvement, not a confirmed fix for the reported error.

`NET::ERR_CERT_AUTHORITY_INVALID` means the browser cannot establish trust in the certificate it received. Network inspection, a Wi-Fi sign-in/block page, device trust problems, and an incomplete certificate chain are possible causes; the cause on the affected network remains unconfirmed. Earlier statements that the warning definitely proved interception were too strong.

## Verified starting point
- Lovable reports `rubiconmed.us` connected and published, with matching routing records and verified ownership.
- The domain currently uses Namecheap nameservers, and its website address matches Lovable's expected address.
- Public checks show Private Email mail servers and an SPF record covering Private Email and Mailgun. These checks are not a complete inventory of email or subdomain records.

## Plan
1. **Prepare a complete record inventory and recovery path**
   - Read the existing Namecheap records using an export or screenshots you provide; public lookups alone cannot find every subdomain or DKIM selector.
   - Preserve all website, verification, mail, SPF, DKIM, DMARC, Mailgun, and other service records. Keep email-related and verification records unproxied.
   - Save the original nameservers and record values. Check DNSSEC before changing nameservers so an old delegation signature cannot break resolution.
2. **Set up Cloudflare without switching traffic prematurely**
   - Connect your Cloudflare account when implementation begins and inspect the exact zone and available permissions.
   - Use the free plan if sufficient; request approval before enabling anything paid.
   - Copy and compare the entire record inventory before requesting the Namecheap nameserver change. Automatic imports are not assumed complete.
   - Keep the existing website serving directly until the new DNS setup is ready. You make the nameserver change in Namecheap when instructed.
3. **Coordinate Lovable proxy verification and trusted HTTPS**
   - Follow Lovable's custom-domain flow for “Uses Cloudflare or similar proxy” and use the exact verification records it supplies; do not invent record targets or disconnect the working domain blindly.
   - Confirm certificates cover both the root domain and `www` before enabling the proxy on those website records.
   - Use Full (strict) encryption only after confirming the origin has a valid matching certificate; never use Flexible mode or bypass certificate checks.
   - Explain each exact DNS change before requesting approval. For SSL/trust changes, explain affected traffic, possible outages, and recovery, then obtain a second explicit confirmation before acting.
4. **Validate and recover if necessary**
   - Check multiple public resolvers, both website addresses, trusted certificate chains, redirects, and Lovable domain status.
   - Verify pages, the existing About-page form, consultation flow, case-study flow, and PDF download. Avoid firing live email automations without approval; arrange an approved test submission for full verification.
   - Verify email-related records stayed unchanged and request an actual send/receive check.
   - If proxying breaks the website, restore direct website routing using the preserved values while retaining the copied email records. Nameserver rollback may also take time to propagate.
5. **Address network-specific blocking separately**
   - Respect the Palo Alto and Cisco results you already supplied; do not assume the site is uncategorized everywhere.
   - Review other relevant filter vendors and request recategorization only where an actual result warrants it.
   - Retest from a previously affected workplace or YMCA connection if available. If the warning persists, obtain the certificate issuer or have that network's IT team check inspection, trust, and filtering for both addresses.
   - Do not instruct visitors to bypass the warning or enter information on an untrusted connection.

## Technical boundaries
- No migration of hosting to Cloudflare Pages or Workers, and no website appearance, SEO, or form-automation changes in this plan.
- Preserve the existing prerender pipeline and shared SEO generation.
- Cloudflare credentials remain outside browser code. Account access is used only for requested, approved operations.
- Do not add aggressive caching, firewall challenges, or new HSTS policies as part of this change.

## What requires your participation
Cloudflare account access, the complete Namecheap DNS inventory, the nameserver change, approval of exact changes, and testing from an affected network. External network policy and device-trust problems cannot be guaranteed fixed from the website.
