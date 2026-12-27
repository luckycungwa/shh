import { execSync } from "node:child_process";

/**
 * Resolve the commit this build was made from, so /api/deployment-status can
 * prove what production is serving.
 *
 * The host env var is preferred (hCode/Coolify: SOURCE_COMMIT or GIT_COMMIT),
 * but hCode does not reliably export one — which left the endpoint returning
 * 503 and made it impossible to attribute a ranking change to a deploy. Falling
 * back to the git checkout the build runs from removes that dependency.
 */
function resolveCommitSha() {
  const fromEnv =
    process.env.NEXT_PUBLIC_BUILD_COMMIT_SHA ||
    process.env.SOURCE_COMMIT ||
    process.env.GIT_COMMIT;
  if (fromEnv) return fromEnv;
  try {
    return execSync("git rev-parse --short HEAD", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    // Source tarball with no .git — leave it blank rather than fail the build.
    return "";
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BUILD_COMMIT_SHA: resolveCommitSha(),
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.sassahelphub.co.za' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/blog', destination: '/updates', statusCode: 301 },
      { source: '/blog/:path*', destination: '/updates', statusCode: 301 },
      { source: '/application-tracking', destination: '/', statusCode: 301 },
      { source: '/offices', destination: '/resources', statusCode: 301 },
      { source: '/bank-details', destination: '/grants/srd-r370-grant', statusCode: 301 },
      { source: '/srd-grant-guide', destination: '/grants/srd-r370-grant', statusCode: 301 },
      { source: '/old-age-grant-guide', destination: '/guides', statusCode: 301 },
      { source: '/disability-grant-guide', destination: '/guides', statusCode: 301 },
      { source: '/child-support-grant-guide', destination: '/guides', statusCode: 301 },
      { source: '/foster-child-grant-guide', destination: '/guides', statusCode: 301 },
      { source: '/care-dependency-grant-guide', destination: '/guides', statusCode: 301 },
      { source: '/war-veterans-grant-guide', destination: '/guides', statusCode: 301 },
      { source: '/grant-in-aid-guide', destination: '/guides', statusCode: 301 },
      { source: '/scams', destination: '/scam-alert', statusCode: 301 },
      { source: '/financial-tools', destination: '/', statusCode: 301 },
      { source: '/eligibility', destination: '/guides', statusCode: 301 },
      { source: '/travel', destination: '/guides', statusCode: 301 },
      { source: '/account-management', destination: '/guides', statusCode: 301 },
      { source: '/assistance', destination: '/guides', statusCode: 301 },
      { source: '/payment-issues', destination: '/guides', statusCode: 301 },
      { source: '/communication', destination: '/guides', statusCode: 301 },
      { source: '/biometrics', destination: '/guides', statusCode: 301 },
      { source: '/grant-reviews', destination: '/guides', statusCode: 301 },
      { source: '/applications', destination: '/guides', statusCode: 301 },
      { source: '/fraud-prevention', destination: '/scam-alert', statusCode: 301 },
      { source: '/grant-amounts', destination: '/guides', statusCode: 301 },
      { source: '/updates/update-2026-027', destination: '/payment-calendar', statusCode: 301 },
      { source: '/updates/update-2026-022', destination: '/payment-calendar', statusCode: 301 },
      { source: '/updates/update-2026-018', destination: '/payment-calendar', statusCode: 301 },
      { source: '/updates/update-2026-015', destination: '/payment-calendar', statusCode: 301 },
      { source: '/updates/update-2026-013', destination: '/payment-calendar', statusCode: 301 },
      { source: '/updates/update-2026-001', destination: '/payment-calendar', statusCode: 301 },
      { source: '/updates/update-2026-009', destination: '/updates', statusCode: 301 },
      { source: '/updates/update-2026-030', destination: '/guides/grant-verification-process', statusCode: 301 },
      { source: '/updates/update-2026-032', destination: '/updates', statusCode: 301 },
      // Phase 5 prune (approved 9 Dec 2026): retire time-bound month posts and
      // duplicates to the evergreen page that already answers the query.
      { source: '/updates/update-2026-036', destination: '/dates/september-2026', statusCode: 301 },
      { source: '/updates/update-2026-037', destination: '/dates/september-2026', statusCode: 301 },
      { source: '/updates/update-2026-038', destination: '/dates/october-2026', statusCode: 301 },
      { source: '/updates/update-2026-november-dates-confirmed', destination: '/dates/november-2026', statusCode: 301 },
      { source: '/updates/update-2026-november-review', destination: '/dates/november-2026', statusCode: 301 },
      { source: '/updates/update-2026-012', destination: '/payment-calendar', statusCode: 301 },
      { source: '/updates/update-2026-003', destination: '/guides/official-sassa-portal-guide', statusCode: 301 },
      { source: '/updates/update-2026-011', destination: '/guides/bank-details-pending-fix', statusCode: 301 },
      { source: '/updates/update-2026-010', destination: '/guides/grant-verification-process', statusCode: 301 },
      { source: '/updates/update-2026-023', destination: '/guides/income-source-detected-appeal', statusCode: 301 },
      { source: '/updates/update-2026-020', destination: '/guides/appeal-guide', statusCode: 301 },
      { source: '/grants/srd-grant', destination: '/grants/srd-r370-grant', statusCode: 301 },
      { source: '/grants/older-persons-grant', destination: '/grants/old-age-pension', statusCode: 301 },
      { source: '/guides/srd-grant', destination: '/grants/srd-r370-grant', statusCode: 301 },
      { source: '/guides/change-banking-details', destination: '/guides/bank-details-pending-fix', statusCode: 301 },
      { source: '/guides/biometric-verification-guide', destination: '/guides/biometric-fix-guide', statusCode: 301 },
      { source: '/guides/guide-means-test', destination: '/guides/bulk-means-test', statusCode: 301 },
      { source: '/guides/guide-report-fraud', destination: '/scam-alert', statusCode: 301 },
      { source: '/guides/postbank-black-card', destination: '/guides/postbank-black-card-guide', statusCode: 301 },
      { source: '/guides/status-check-no-phone', destination: '/guides/ussd-codes', statusCode: 301 },
      { source: '/guides/best-bank-accounts-sassa-beneficiaries', destination: '/guides/best-bank-accounts-sassa-2026', statusCode: 301 },
      { source: '/guides/guide-001', destination: '/guides/apply-child-support-grant', statusCode: 301 },
      { source: '/status/null', destination: '/status/no-status', statusCode: 301 },
      // Duplicate-intent merge (10 Dec 2026): five decline-reason pages duplicated the
      // richer status/guide page that already answers the same query. 301 the thinner
      // page into the survivor so we stop splitting our own relevance.
      { source: '/decline-reason/uif-registered', destination: '/status/uif-registered', statusCode: 301 },
      { source: '/decline-reason/nsfas-registered', destination: '/status/nsfas-registered', statusCode: 301 },
      { source: '/decline-reason/identity-verification-failed', destination: '/status/identity-verification', statusCode: 301 },
      { source: '/decline-reason/invalid-bank-details', destination: '/status/bank-details-pending', statusCode: 301 },
      { source: '/decline-reason/income-source-detected', destination: '/guides/income-source-detected-appeal', statusCode: 301 },
      { source: '/updates/update-2026-005', destination: '/guides/grant-amounts-history', statusCode: 301 },
      { source: '/updates/update-2026-006', destination: '/grants/child-support-grant', statusCode: 301 },
      { source: '/updates/update-2026-007', destination: '/sassa-offices', statusCode: 301 },
      { source: '/updates/update-2026-008', destination: '/guides/apply-sassa-grants', statusCode: 301 },
      { source: '/updates/update-2026-021', destination: '/sassa-offices', statusCode: 301 },
      { source: '/updates/update-2026-025', destination: '/guides/ussd-codes', statusCode: 301 },
      { source: '/updates/update-2026-026', destination: '/payment-calendar', statusCode: 301 },

      // Legacy URL shapes that leaked into the wild before the link fixes on
      // 2026-11-12: the appeals FAQ split the official portal URL into local
      // paths, and office towns with a parenthetical former name produced slugs
      // like "mbombela-nelspruit" that never existed as routes.
      { source: '/srd', destination: '/grants/srd-r370-grant', statusCode: 301 },
      { source: '/appeals/appeal', destination: '/appeals', statusCode: 301 },
      { source: '/sassa-offices/mpumalanga/mbombela-nelspruit', destination: '/sassa-offices/mpumalanga/mbombela', statusCode: 301 },
      { source: '/sassa-offices/eastern-cape/gqeberha-port-elizabeth', destination: '/sassa-offices/eastern-cape/gqeberha', statusCode: 301 },
      { source: '/sassa-offices/kwazulu-natal/stanger-kwadukuza', destination: '/sassa-offices/kwazulu-natal/stanger', statusCode: 301 },
      { source: '/sassa-offices/mpumalanga/witbank-emalahleni', destination: '/sassa-offices/mpumalanga/witbank', statusCode: 301 },
    ];
  },
};

export default nextConfig;

