## Changelog

### 1.4.0

2026-05-09

#### Fix

- fix template literal asset path transformation for Vite 8 so asset URLs in template literals are correctly rewritten to use dynamic publicPath.

### 1.3.0

_2026-02-07_

#### Feat

- optimize HTML transformation to group preloads by parentTagName when `insertBodyAfter` is false, inserting scripts in their respective parent tags (head/body).

#### Refactor

- extract `generateInjectCode` function to reduce code duplication and improve maintainability.

### 1.2.0

_2025-06-05_

#### Feat

- transform HTML to support custom publicPath.

### 1.1.2

_2025-06-04_

#### Fix

- update asset tag selector to include all relevant tags in transformHtml function. Change from head to global.

### 1.1.0

_2024-05-15_

#### Chore

- support defer load script.


### 1.0.3

_2024-04-29_

#### Chore

- add peerDependencies.

### 1.0.2

_2024-02-02_

#### Fix

- Fix failing transformations due to wrong string / template order.

### 1.0.1

_2024-02-02_

#### Feat

- Add support for replacement in template literals. ([#28](https://github.com/chenxch/vite-plugin-dynamic-base/pull/28) by [@joarfish](https://github.com/joarfish))


### 1.0.0

_2023-06-07_

#### Feat

- Using SWC for token transformation （[#23](https://github.com/chenxch/vite-plugin-dynamic-base/pull/23) by [@joarfish](https://github.com/joarfish)）


### 0.4.9

_2023-04-11_
#### Fix

- fix html template src parse ([#21](https://github.com/chenxch/vite-plugin-dynamic-base/issues/21))

### 0.4.8

_2023-01-15_
#### Fix

- fix legacy assets path ([#19](https://github.com/chenxch/vite-plugin-dynamic-base/issues/19) by [@jgsrty](https://github.com/jgsrty))

### 0.4.5

_2022-09-07_
#### Fix

- support aysnc load components.([#14](https://github.com/chenxch/vite-plugin-dynamic-base/issues/14))
### 0.4.4

_2022-06-24_
#### Feat

- support legacy modernPolyfills.([#9](https://github.com/chenxch/vite-plugin-dynamic-base/issues/9))

### 0.4.3

_2022-06-21_
#### Bug fixes

- template strings does not work.([#8](https://github.com/chenxch/vite-plugin-dynamic-base/issues/8))

### 0.4.1

_2022-05-09_
#### Bug fixes

- Legacy is invalid in browsers such as IE11.


### 0.4.0

_2022-05-01_

#### Features

- compatible `vite-plugin-pwa`
- base mark

#### Bug fixes

- Multi-level cdn reference resource path fix

#### Refactors

- Replace the matching scheme and use the base attribute as a marker bit
- Code structure adjustment, introduction of asynchronous processing


### 0.3.0

_2022-04-23_

#### Features

- setup simple unit tests with `vitest`. (#5 by @zhoujinfu)

#### Bug fixes

- import.env.LEGACY cause undefined errors with vite config `define`. (#5 by @zhoujinfu)