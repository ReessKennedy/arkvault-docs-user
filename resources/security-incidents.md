# Security Incidents
Bitwarden has maintained a relatively strong security track record, with no publicly confirmed large-scale breach of customer password vaults. Several aspects of its architecture and development practices may contribute to this:
* **Open-source code:** Independent security researchers can inspect its implementation and identify vulnerabilities.
* **Zero-knowledge encryption:** Vaults are encrypted locally before being transmitted to Bitwarden's servers
* **Independent security audits:** Third-party security firms regularly evaluate its software and infrastructure.
* **Self-hosting support:** Users can retain control over their own vault storage rather than relying on Bitwarden's centralized infrastructure.
* **Bug bounty program:** Security researchers are incentivized to responsibly disclose vulnerabilities.

These practices may reduce the likelihood of a major breach, although they cannot guarantee immunity. Bitwarden did experience a software supply-chain incident in April 2026, but reported that stored vault data was unaffected.

**Open-source transparency is a particularly compelling advantage:** security is not dependent exclusively on the competence and oversight of one company's internal engineering team.
## Major password manager security incidents
| **Password manager** | **Year** | **Users compromised or affected** | **Incident / data exposed** |
|:-:|:-:|:-:|:-:|
| LastPass | 2015 | Undisclosed | Emails, authentication hashes and password reminders |
| Keeper | 2017 | None reported | Browser extension vulnerability |
| Passwordstate | 2021 | Undisclosed | Password records exposed through malicious software update |
| LastPass | 2022 | 1.6 million UK; 33 million alleged globally | Encrypted vaults, website URLs and personal information |
| Norton Password Manager | 2022–23 | ~6,500 notified | Account takeovers; potential password exposure |
| 1Password | 2023 | None reported | Internal systems accessed through Okta breach |
| Dashlane | 2026 | Fewer than 20 | Encrypted password vaults |
| Bitwarden | 2026 | Undisclosed | Malicious CLI package; no confirmed vault exposure |
| LastPass | 2026 | Undisclosed | Customer contact information and support records |
| mSecure | 2026 | Undisclosed | Encrypted customer database |
| 1Password | 2026 | Undisclosed | Customer names, emails, account metadata and source code |
**Note:** Users affected does not necessarily mean their passwords were decrypted or stolen. Undisclosed counts should not be interpreted as zero. This is a consolidated version of the previous research, rather than a new security audit.

### References
1. LastPass (2015) — ~[Security breach coverage](https://hacked.com/news/1password-data-breach-vaults/?utm_source=chatgpt.com)~
2. Keeper (2017) — ~[Keeper security incident history](https://www.keepersecurity.com/blog/2022/08/03/has-keeper-been-hacked/?utm_source=chatgpt.com)~
3. Passwordstate (2021) — ~[Malwarebytes: Supply chain attack](https://www.malwarebytes.com/blog/news/2021/04/password-manager-hijacked-to-deliver-malware-in-supply-chain-attack?utm_source=chatgpt.com)~
4. LastPass (2022) — ~[UK ICO enforcement report](https://ico.org.uk/action-weve-taken/enforcement/2025/11/lastpass-uk-ltd?utm_source=chatgpt.com)~
5. Norton (2022–23) — ~[The Record: Credential stuffing attacks](https://therecord.media/norton-lifelock-says-925000-accounts-targeted-by-credential-stuffing-attacks?utm_source=chatgpt.com)~
6. 1Password (2023) — ~[Official Okta incident report](https://1password.com/blog/okta-incident?utm_source=chatgpt.com)~
7. Dashlane (2026) — ~[Official security advisory](https://support.dashlane.com/hc/en-us/articles/36038764990866-Security-advisory-Brute-force-attack-on-Dashlane-user-accounts?utm_source=chatgpt.com)~
8. Bitwarden (2026) — ~[Official supply chain incident statement](https://community.bitwarden.com/t/bitwarden-statement-on-checkmarx-supply-chain-incident/96127?utm_source=chatgpt.com)~
9. LastPass (2026) — ~[Official supply chain incident response](https://blog.lastpass.com/posts/klue-supply-chain-incident-and-lastpass-response?utm_source=chatgpt.com)
10. mSecure (2026) — ~[BleepingComputer breach coverage](https://www.bleepingcomputer.com/news/security/msecure-password-manager-hack-prompts-password-reset-warnings/?utm_source=chatgpt.com)~
11. 1Password (2026) — ~[Official November security incident report](https://1password.com/blog/update-on-nov-2026-security-incident?utm_source=chatgpt.com)~  
