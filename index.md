# ArkVault User Guide

## What ⚡
ArkVault is a native macOS application that helps you better organize, sort, manage and update your saved passwords. 

It was built out of frustration with the functionality, layout and tech stack of the standard clients for Bitwarden — and LastPass or 1Pass, for that matter. 

ArkVault connects with the standard Bitwarden cloud run by the original develoers or self-hosted Bitwarden or Vaultwarden installs. 
## Why 🤷‍♂️
Bitwarden is trusted tool for storing passwords but the tools created to view and organize those passwords aren’t great. 

Table issue
The first limitation for every user is the lack of a “table view” that allow you to quickly scan and redorder all your password by all the pieces of meta information stored. The lack of this view for a database of hundreds of passwords is not just aesthetics. It becomes a serious data management limitation for a world that just wants to store everything in a spreadsheet or table view. Below is a deeper dive on the problems with this view not being a part of the default apps for Bitwarden (and other major Password apps) and how we solved it for macOS users!

Memory - Electron vs. Native - The second issue: 
- Bitwarden is an electron app that consumes far more memory than it should. 
- The macOS app is 676.2MB on my mac. ArkVault is 9.5MB. 
- ArkVault you can leave open all day without disrupting your machine much at all. Bitwarden’s default app, not so much … like 

The following links will allow you to read more details supporting the improvements made by this app to these two issues: 
1. Table view - “recent passwords problem”
2. Memory consumption

Password managers are supposed to save users time and improve security but mine started 

## Details 📋
- Problems with Bitwarden design (and others)
- Memory comparison and savings (aka problems with Bitwarden teck stack)
## Helpful guides
- Mutli-factor authentication
- Password generation and choosing
- How many passwords do people have? 

## Future ideas
- iOS - We probably won’t build an iOS version of this app. Password lookups on mobile are about search and despite not being native, Bitwarden’s client is okay for that. ArkVault solves the problem of organization, which is a very macOS thing. 



A practical guide to SPass, a native macOS client for Vaultwarden and self-hosted Bitwarden servers.

<div class="tip custom-block" style="padding-top: 8px">

SPass requires macOS 26 or later and a Vaultwarden or self-hosted Bitwarden server. It does not currently connect to Bitwarden-hosted cloud accounts.

</div>


## Start here

- [Read the user guide](/guides/user-guide) to connect your vault, browse and edit items, and learn the core features.
- [Compare the table workflow](/comparisons/) with the public product information for Bitwarden, LastPass, and 1Password.

## About SPass

SPass is built in Swift and SwiftUI rather than Electron or a web view. Its configurable table view brings vault item details together in a sortable overview. The guide describes the current workflow and its practical limits without making unsupported performance claims.

[Visit the SPass project](https://github.com/arkvault/arkvault) for downloads, source code, release notes, and security documentation.
