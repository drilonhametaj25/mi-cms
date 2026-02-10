# MiCMS Fonts

Scarica i seguenti font da Fontshare e copia i file `.woff2` in questa cartella.

## File richiesti

| Font | Download | File da copiare |
|------|----------|-----------------|
| Clash Display | [fontshare.com/fonts/clash-display](https://www.fontshare.com/fonts/clash-display) | `WEB/fonts/ClashDisplay-Variable.woff2` |
| Satoshi | [fontshare.com/fonts/satoshi](https://www.fontshare.com/fonts/satoshi) | `WEB/fonts/Satoshi-Variable.woff2` |
| Cabinet Grotesk | [fontshare.com/fonts/cabinet-grotesk](https://www.fontshare.com/fonts/cabinet-grotesk) | `WEB/fonts/CabinetGrotesk-Variable.woff2` |
| General Sans | [fontshare.com/fonts/general-sans](https://www.fontshare.com/fonts/general-sans) | `WEB/fonts/GeneralSans-Variable.woff2` |

## Struttura finale

```
public/fonts/
├── ClashDisplay-Variable.woff2
├── Satoshi-Variable.woff2
├── CabinetGrotesk-Variable.woff2
├── GeneralSans-Variable.woff2
└── README.md
```

## Utilizzo in Tailwind

```html
<!-- Font primari -->
<h1 class="font-heading">Clash Display heading</h1>
<p class="font-body">Satoshi body text</p>

<!-- Font alternativi -->
<h2 class="font-heading-alt">Cabinet Grotesk heading</h2>
<p class="font-body-alt">General Sans body text</p>
```

## CSS Variables

```css
font-family: var(--font-clash-display);
font-family: var(--font-satoshi);
font-family: var(--font-cabinet-grotesk);
font-family: var(--font-general-sans);
```
