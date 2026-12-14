# Security verification checklist

| Control | Verification |
| --- | --- |
| Code scanning | Security > Code scanning: verify successful analysis and triage open alerts. |
| Secret scanning and push protection | Settings > Advanced Security: confirm enabled; review alerts in Security. Never test with real credentials. |
| Dependabot alerts and security updates | Confirm settings and review alerts; weekly version-update configuration is checked in. |
| Dependency review | Open a normal pull request and confirm the review job runs. The action fails on newly introduced moderate-or-higher vulnerabilities. |
| CI supply chain | Inspect full commit pins, read-only permissions, disabled credential persistence and lockfile installation. |
| Branch rules | Owner can require verified checks, review and no force-pushes; changes to rules are separate from source commits. |
| Agent safety | Review prompt instructions and actual host tool permissions; do not assume a prompt is a security sandbox. |
| Local API/MCP | Run tests with fictional input; never expose local API to the internet or auto-enable tools. |

Do not claim independent security certification or zero vulnerabilities. Scanner settings and private alerts are not inferred from source files.

Official references: [Code scanning setup](https://docs.github.com/en/code-security/concepts/code-scanning/setup-types), [dependency review](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/configure-dependency-review-action), [Dependabot options](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference).
