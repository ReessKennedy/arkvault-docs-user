# Native - Low Memory
ArkVault uses SwiftUI and macOS frameworks, without an Electron shell or embedded web view. That supports the project's aim of using fewer desktop-app resources while sitting open all day. Actual memory use depends on the vault and environment; see the note above rather than treating this as a benchmark claim.

| **Password manager**                                         | **Architecture** | **Technology stack**      | **Download size** |
|:------------------------------------------------------------:|:----------------:|:-------------------------:|:-----------------:|
| ArkVault ⭐                                                   | Swift            | Swift                     | 9MB               |
| 1Password                                                    | Electron         | React, TypeScript, Rust   | 20.8 MB*          |
| Bitwarden                                                    | Electron         | Angular, TypeScript, Rust | 310.1 MB          |
| LastPass                                                      | Electron         | JavaScript, Chromium      | 209.4 MB          |
| NordPass                                                      | Electron         | JavaScript, Chromium      | 132 MB            |
| Keeper                                                        | Electron         | JavaScript, Node.js       | 409.1 MB          |
| Proton Pass                                                   | Electron         | React, TypeScript         | 255.1 MB          |


Memory - Electron vs. Native - The second issue: 
- Bitwarden is an electron app that consumes far more memory than it should. 
- The macOS app is 676.2MB on my mac. ArkVault is 9.5MB. 
- ArkVault you can leave open all day without disrupting your machine much at all. Bitwarden’s default app, not so much … like 
