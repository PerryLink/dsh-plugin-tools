# dsh-plugin-tools

DeepSeek Harness प्लगइन डेवलपर टूलचेन का निरीक्षण करने के लिए एक ही कमांड: जाँचें कि कौन से टूल इंस्टॉल हैं, स्थानीय पूर्वापेक्षाओं का निदान करें, और कॉपी करने के लिए तैयार इंस्टॉल तथा अपडेट कमांड प्रिंट करें।

> **टूलचेन एकीकरण सूचना**: इस टूल की क्षमताएँ अब एकीकृत डेवलपर CLI **`dsh-dev`** (`dsh-plugin-dev`) में शामिल हैं। नए प्रोजेक्ट्स को `npx dsh-dev tools` चलाने के लिए प्रोत्साहित किया जाता है; यह रिपॉजिटरी बैकवर्ड-कम्पैटिबल प्रवेश बिंदु के रूप में प्रकाशित रहती है (कभी अप्रकाशित नहीं)।

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-tools?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-tools) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-tools/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-tools/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%E2%89%A524.9-339933?style=flat-square&labelColor=2B3245)](#संगतता) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-tools)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · **हिन्दी** · [कॉन्फ़िगरेशन](docs/configuration.md) · [प्लगइन परिवार](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **2,702** (2026-11-02 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-tools); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

![dsh-plugin-tools real tool-result card](docs/assets/dsh-plugin-tools-tool-card-2026-12-13.png)

*वास्तविक स्क्रीनशॉट (2026-12-13, `dsh-v0.3.0-rc.1`): DeepSeek Harness Web UI `node bin/dsh-tools.js list` के लिए `bash` टूल कार्ड रेंडर करता हुआ, जो पैकेज, बाइनरी और इंस्टॉलेशन स्थिति के साथ नौ-टूल कैटलॉग दिखाता है।*

## अवलोकन

`dsh-plugin-tools` (CLI बाइनरी `dsh-tools`) DeepSeek Harness प्लगइन डेवलपर टूलचेन के लिए शून्य-निर्भरता, ऑफ़लाइन निर्देशिका और पर्यावरण डॉक्टर है। यह नौ ज्ञात टूल की इंस्टॉलेशन स्थिति सूचीबद्ध करता है, `node` / `npm` / `dsh` / `git` पूर्वापेक्षाओं की जाँच करता है, और सटीक `npm install -g` कमांड (`executed: false`) प्रिंट करता है ताकि हर इंस्टॉलेशन आपके स्पष्ट नियंत्रण में रहे।

सामुदायिक टूल, DeepSeek से संबद्ध नहीं। कैनोनिकल रिपॉजिटरी: [PerryLink/dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools) ([Gitee मिरर](https://gitee.com/perrylink/dsh-plugin-tools))।

## त्वरित शुरुआत

1. `npx` के माध्यम से ऑन-डिमांड चलाएँ या वैश्विक रूप से इंस्टॉल करें:

```sh
npx dsh-plugin-tools list
npm i -g dsh-plugin-tools
```

2. स्थानीय Node, npm, dsh और git पूर्वापेक्षाओं की जाँच करें:

```sh
dsh-tools doctor
```

3. टूलचेन पैकेजों के लिए इंस्टॉल या अपडेट कमांड प्रिंट करें:

```sh
dsh-tools install clinic
dsh-tools update
```

## मुख्य क्षमताएँ

- **नौ-टूल कैटलॉग**: पैकेज नाम, बाइनरी और इंस्टॉलेशन स्थिति (`yes` / `no` / `unknown`) के साथ `start`, `ready`, `dev`, `tools`, `primer`, `clinic`, `test-drive`, `codemod`, और `standards` को ट्रैक करता है।
- **पर्यावरण डॉक्टर**: `doctor` स्पष्ट निकास कोड के साथ `node`, `npm`, `dsh`, और `git` उपलब्धता सत्यापित करता है।
- **केवल-प्रिंट सीमा**: `install <tool>` और `update` आपकी मशीन को संशोधित करने के बजाय `"executed": false` के साथ सटीक `npm install -g` कमांड प्रिंट करते हैं।
- **संरचित JSON आउटपुट**: चारों उप-कमांड `--json` का समर्थन करते हैं और स्क्रिप्ट व एजेंटों के लिए `schema: dsh-plugin-tools/1` उत्सर्जित करते हैं।

## यह कैसे काम करता है

![dsh-plugin-tools capability matrix and command outputs](docs/assets/dsh-plugin-tools-flow-v5-light.svg)

एक स्थिर `KNOWN[9]` रजिस्ट्री प्रत्येक टूल ID को उसके पैकेज और बाइनरी नाम से मैप करती है, और ऑफ़लाइन स्थानीय PATH उपलब्धता की जाँच करती है (स्टैंडअलोन बाइनरी रहित टूल `unknown` रिपोर्ट करते हैं)। प्रत्येक उप-कमांड `executed: false` केवल-प्रिंट सीमा पर साफ़-सुथरे ढंग से रुकता है।

## कमांड, टूल और UI

| कमांड | विकल्प | विवरण |
|---|---|---|
| `dsh-tools list` | `[--json]` | सभी नौ डेवलपर टूल और उनकी स्थानीय इंस्टॉलेशन स्थिति सूचीबद्ध करें |
| `dsh-tools doctor` | `[--json]` | `node`, `npm`, `dsh`, और `git` पूर्वापेक्षाओं की जाँच करें |
| `dsh-tools install <tool>` | `[--json]` | किसी विशिष्ट टूल के लिए `npm install -g` कमांड प्रिंट करें |
| `dsh-tools update` | `[--json]` | इंस्टॉल किए गए टूल के लिए अपडेट कमांड प्रिंट करें |

## कॉन्फ़िगरेशन

`dsh-plugin-tools` कोई कॉन्फ़िगरेशन फ़ाइल उपयोग नहीं करता और किसी DSH प्रोफ़ाइल से नहीं जुड़ता। उप-कमांड फ़्लैग और JSON स्कीमा विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **ऑफ़लाइन और केवल-पठन**: शून्य नेटवर्क अनुरोध करता है, शून्य फ़ाइलें लिखता है, और कभी आपकी ओर से `npm install` नहीं चलाता।
- **स्पष्ट निष्पादन**: `install` और `update` केवल मैन्युअल समीक्षा और निष्पादन के लिए कमांड प्रिंट करते हैं।
- **निश्चित कैटलॉग दायरा**: मनमाने वैश्विक npm पैकेजों के बजाय नौ अंतर्निहित PerryLink डेवलपर टूल को ट्रैक करता है।

## संगतता

| आवश्यकता | समर्थित सीमा |
|---|---|
| लक्षित DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| रनटाइम रूप | शून्य-निर्भरता Node ESM CLI (`bin/dsh-tools.js`) |

## एक्सटेंशन और उन्नत उपयोग

- **एकीकृत CLI एकीकरण**: यदि `dsh-plugin-dev` इंस्टॉल है, तो सीधे `dsh-dev tools list` या `dsh-dev tools doctor` चलाएँ।
- **ऑनबोर्डिंग और CI जाँच**: डेवलपर ऑनबोर्डिंग स्क्रिप्ट या CI प्रीफ़्लाइट जाँच में `--json` (`schema: dsh-plugin-tools/1`) पार्स करें।
- **प्रोग्रामेटिक API**: कस्टम Node टूलिंग में सीधे `./src/tools.js` इम्पोर्ट करें।

## अक्सर पूछे जाने वाले प्रश्न

**`dsh-tools install` स्वचालित रूप से `npm install -g` क्यों नहीं चलाता?**
CLI को सख्ती से केवल-पठन और ऑडिट योग्य बनाए रखने के लिए — सटीक कमांड प्रिंट करने से आप चलाने से पहले वैश्विक पैकेज परिवर्तनों की समीक्षा कर सकते हैं।

**`standards` में `unknown` क्यों दिखता है?**
दस्तावेज़ीकरण और मानक रिपॉजिटरी PATH पर कोई वैश्विक बाइनरी इंस्टॉल नहीं करते, इसलिए इंस्टॉलेशन स्थिति की स्थानीय रूप से जाँच नहीं की जा सकती और इसे ईमानदारी से `unknown` रिपोर्ट किया जाता है।

**क्या नए प्रोजेक्ट्स को `dsh-plugin-tools` या `dsh-plugin-dev` इंस्टॉल करना चाहिए?**
एकीकृत CLI `dsh-plugin-dev` इंस्टॉल करें (`dsh-dev tools` का उपयोग करते हुए), जिसमें पहले से ही `dsh-plugin-tools` शामिल है।

## इकोसिस्टम और अंतरसंचालनीयता

`dsh-plugin-tools` [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) के `tools` उप-कमांड को शक्ति प्रदान करता है और [dsh-primer](https://github.com/PerryLink/dsh-primer), [dsh-clinic](https://github.com/PerryLink/dsh-clinic), [dsh-test-drive](https://github.com/PerryLink/dsh-test-drive), और [dsh-codemod](https://github.com/PerryLink/dsh-codemod) का पूरक है। [docs/family.md](docs/family.md) में पूर्ण 99-प्लगइन कैटलॉग ब्राउज़ करें।

## विकास और लाइसेंस

```sh
pnpm install
pnpm test
pnpm run coverage
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त। [GitHub Issues](https://github.com/PerryLink/dsh-plugin-tools/issues) पर समस्याओं की रिपोर्ट करें।

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools)
<!-- /automd:footer -->
