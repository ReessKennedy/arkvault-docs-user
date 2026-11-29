# TOTP
==ADD HERE: May be best to us a different app for this … not having everyhing in one spot==

If a login has a TOTP setup, ArkVault displays its rotating one-time code in the item and in **Codes** in the sidebar. Use **⌃⌘C** to copy the current code; the clipboard clears after 30 seconds. The app does not reveal or copy the underlying TOTP seed.

Bitwarden includes an integrated authenticator that generates time-based one-time passwords (TOTP) for accounts that use two-factor authentication (2FA).

Authentication keys are stored alongside login credentials, allowing users to access both their password and verification code from the same vault item.

Verification codes typically refresh every 30 seconds.

Storing TOTP keys is free, but generating verification codes within the vault requires a paid Bitwarden subscription.

[Bitwarden Documentation: Integrated Authenticator](https://bitwarden.com/help/authenticator-keys/)
