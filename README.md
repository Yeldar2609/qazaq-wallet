# Qazaq Wallet

A Kazakh-language fork of [Unstoppable Wallet for Android](https://github.com/horizontalsystems/unstoppable-wallet-android) with Kazakhstani tenge (KZT) as a base currency option.

Built for **Zcash Build Weekend 2026 (Kazakhstan)**.

**Track:** VI. Developer Tools & Infrastructure (wallet localization) + the Unstoppable Open-Source Challenge

## 1. Team

| | Details |
|---|---|
| Author | Yeldar Ali |
| Role | Solo developer, responsible for all work |
| Built before the event | Nothing |
| Built during the event | 20 December 2026 |
| Reused code | The entire upstream Unstoppable Wallet codebase |
| AI assistance | Translation and README by OpenAI Codex, coordination by Claude Code |
| Review | Yeldar Ali |
| License | MIT, inherited from upstream Unstoppable Wallet |

## 2. Project Description

Kazakhstan has about 20 million people, and Kazakh is the state language. None of the main Zcash wallets offer a Kazakh interface or display balances in tenge. Privacy technology that people cannot read does not get used.

Qazaq Wallet addresses this gap through three changes.

**Kazakh translation**

- Translated the full wallet UI into Kazakh (`kk`), covering all 1,764 translatable strings.
- Used OpenAI Codex for machine translation and spot-checked the results.
- Preserved formatting placeholders and coin names.

**Language selection**

- Added Kazakh (`kk`) to `LocaleType` in the in-app language picker.
- Added `kk` to `resourceConfigurations` in the Android build configuration.

**Tenge as a base currency**

- Added `Currency("KZT", "₸", 2, ...)` to the base currency configuration.
- Added a Kazakhstan flag icon for the currency picker.

**Diff summary**

| File | Change | Purpose |
|---|---|---|
| `walletkit/src/main/res/values-kk/strings.xml` | Added | Kazakh UI translation |
| `walletkit/.../helpers/LocaleHelper.kt` | Modified | Register Kazakh in the language picker |
| `app/build.gradle.kts` | Modified | Include Kazakh resources in the build |
| `app/.../core/providers/AppConfigProvider.kt` | Modified | Register KZT as a base currency |
| `walletkit/src/main/res/drawable/icon_32_flag_kazakhstan.xml` | Added | Kazakhstan flag icon |

## 3. Zcash Integration

Unstoppable is a shielded-first Zcash wallet built on the Zcash Android SDK and `librustzcash`. Its existing Zcash features include:

- Shielded addresses
- ZIP-321 payment requests
- Memos
- Tor support

Qazaq Wallet localizes the interface for these features into Kazakh and adds a base currency option for displaying ZEC balances in KZT. Live ZEC-to-KZT pricing depends on upstream market-data support and remains unverified.

No consensus or SDK code was changed.

## 4. Installation

The project follows the standard Unstoppable Android build process.

**Requirements**

- Android Studio (latest version)
- JDK 17 or newer

**Build steps**

1. Open the project in Android Studio.
2. Select the `app` module.
3. Select the `debug` build variant.
4. Build the project.

## 5. Running the Project

1. Run the debug build from Android Studio on an Android device or emulator.
2. Go to **Settings → Language → Қазақша**.
3. Go to **Settings → Base currency → KZT**.

These steps have not yet been verified on a device.

## 6. Testing

**The change set was not compiled or run on a device during the event.** The build machine did not have the Android SDK installed.

Verification was limited to static checks of the translation resources.

| Check | Result |
|---|---|
| XML well-formedness of `values-kk/strings.xml` | Passed |
| Every `<string>` and `<plurals>` name from `values/strings.xml` present in the Kazakh translation | Passed |
| Identical formatting placeholder counts per string, including `%s`, `%1$s` and `%d` | Passed |

Build compatibility, runtime behavior and live KZT pricing remain unverified.

## 7. Project Limitations

- The machine translation needs native-speaker review, especially for financial and security terminology.
- KZT prices depend on the upstream market-data API supporting KZT. This has not been verified.
- The fork has not yet been built or run on a device.
- The Kazakhstan flag icon is a simplified drawing.
- Upstream Unstoppable Wallet changes must be merged regularly to keep the fork current.