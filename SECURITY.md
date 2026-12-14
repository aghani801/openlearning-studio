# Security policy

Early-stage local-first software. Report suspected vulnerabilities privately through GitHub private vulnerability reporting if enabled, or contact the repository owner privately. Never post credentials, personal learner records or exploit payloads publicly.

## Threat model

Untrusted JSON, prompt injection in source material, credential leakage, unsafe tool permissions, local API misuse and dependency supply-chain changes are in scope. The pure engine never evaluates input as code. Inputs and collections are bounded. The browser UI renders via textContent, uses no external assets or network requests and does not persist input. The API requires a random bearer token, rejects browser origins, binds to loopback in its launcher and is not a public service. The CLI reads stdin only. Agent instructions are not enforceable security boundaries. Human review is required before external sharing or publication.

No independent penetration test, full malware scan, formal compliance assessment or host integration certification has been completed. Heuristic secret detection is incomplete. Do not use real personal or confidential data in examples. Do not use the API as a multi-tenant service. GitHub Actions and Node are trust dependencies even though there are no third-party npm runtime packages.

## GitHub security controls

The repository is configured to use SHA-pinned GitHub Actions, read-only CI permissions, npm lockfile installation without lifecycle scripts, weekly Dependabot version update checks for npm and Actions, and dependency review on pull requests (moderate or higher severity blocks the review job). No new npm runtime dependencies are introduced.

Repository owners manage CodeQL default setup, secret scanning, push protection, Dependabot alerts/security updates, and private vulnerability reporting under GitHub security settings. Do not add a competing advanced CodeQL workflow while default setup is active. The repository's automated source checks are separate from GitHub's scanner results. Review the Security tab and Actions logs, resolve confirmed findings, and do not dismiss alerts simply to obtain a clean dashboard. A passing job does not establish an absence of vulnerabilities.

For protected main, require the Studio checks / test and Dependency review / dependency-review checks for pull requests after both have run successfully. Add CodeQL requirements only after verifying the actual check name. Review changes to workflow permissions and external dependencies before merge. Do not enable auto-merge for security-sensitive changes without review.
