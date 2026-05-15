---
name: Studio Aura
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c5c6cd'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8f9097'
  outline-variant: '#45474d'
  surface-tint: '#bbc6e2'
  primary: '#bbc6e2'
  on-primary: '#263046'
  primary-container: '#00081c'
  on-primary-container: '#6e7991'
  inverse-primary: '#545e76'
  secondary: '#e9c349'
  on-secondary: '#3c2f00'
  secondary-container: '#af8d11'
  on-secondary-container: '#342800'
  tertiary: '#5cd8da'
  on-tertiary: '#003738'
  tertiary-container: '#000b0b'
  on-tertiary-container: '#008788'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#bbc6e2'
  on-primary-fixed: '#101b30'
  on-primary-fixed-variant: '#3c475d'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#7cf5f7'
  tertiary-fixed-dim: '#5cd8da'
  on-tertiary-fixed: '#002020'
  on-tertiary-fixed-variant: '#004f50'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Bodoni Moda
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 36px
    fontWeight: '400'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  label-md:
    fontFamily: Montserrat
    fontSize: 10px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.15em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-tablet: 40px
  margin-mobile: 24px
  section-gap: 120px
---

## Brand & Style

This design system embodies the essence of "discreet luxury," drawing inspiration from the quiet confidence of high-end boutique hotels and the curated precision of modern art galleries. The brand personality is sophisticated, architectural, and intentionally reserved, catering to an audience that values understated elegance over overt opulence.

The aesthetic follows a strict **Minimalist** approach with a focus on "less is more." This is achieved through generous whitespace, a high-contrast editorial layout, and meticulous attention to micro-interactions. The interface should feel like a physical space—breathable, rhythmic, and high-end. Visual weight is carried by high-quality photography and structural typography rather than decorative UI elements.

## Colors

The palette is anchored in a "Midnight and Charcoal" foundation to create a sense of depth and exclusivity. The primary color is a deep, near-black navy (#00081C), which serves as the canvas for the entire experience. This is complemented by #111111 for subtle surface variations.

Muted Gold (#D4AF37) is utilized strictly as a "prestige accent" for high-value interactions, such as primary call-to-actions, active navigation states, or bespoke iconography. The extracted teal (#00A4A6) is relegated to a tertiary role, used sparingly for functional feedback or subtle atmospheric gradients to prevent the dark theme from feeling flat. Contrast is maintained through pure white (#FFFFFF) for primary text and line work, ensuring accessibility and a crisp, gallery-like legibility.

## Typography

The typographic hierarchy relies on the tension between a high-contrast serif and a geometric sans-serif. **Bodoni Moda** is used for all headlines to evoke a sense of fashion-forward editorial design and historical prestige. Headlines should be set with tight line-heights and slight negative letter-spacing for a dramatic, "display" effect.

**Montserrat** provides a functional, minimalist counterpoint for body copy and labels. For body text, lighter weights (300) are preferred to maintain the airy, sophisticated feel. Labels and small utility text are always set in uppercase with generous letter-spacing to mimic the architectural signage found in high-end studios.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model within a maximum container width of 1440px, ensuring that layouts feel like intentional compositions rather than fluid digital containers. Large sections of content are separated by an aggressive 120px "section-gap" to emphasize the "less is more" philosophy.

Desktop layouts should utilize a 12-column grid with wide margins (64px) to create a centered, focused experience. On mobile, the grid collapses to 4 columns with 24px margins. Elements should favor asymmetrical placements and unexpected use of negative space to mimic the layout of a physical art catalogue.

## Elevation & Depth

To maintain a "flat luxury" aesthetic, shadows are avoided in favor of **Tonal Layers** and **Low-Contrast Outlines**. Depth is communicated through the layering of surfaces: the base background is Midnight (#00081C), while elevated containers (like cards or menus) use Charcoal (#111111).

Borders are used as structural elements rather than just separators. Use hair-line borders (1px) in low-opacity white (10-15%) to define edges. For interactive elements, a subtle gold-tinted glow or a soft backdrop blur may be used, but the primary indicator of depth should be the stacking of solid, dark colors.

## Shapes

The shape language is strictly **Sharp (0px)**. Rounding is viewed as too casual for this brand’s architectural positioning. Every button, image container, and input field must feature crisp 90-degree angles. This severity reinforces the studio's focus on structure, precision, and high-end construction.

## Components

### Buttons
Primary buttons are solid Muted Gold (#D4AF37) with black Montserrat labels (Uppercase, 600 weight). Secondary buttons are "Ghost" style: a 1px white border with no fill, transitioning to a full white fill on hover.

### Input Fields
Fields consist of a single bottom border (1px white, 40% opacity) with a label floating above it in Montserrat uppercase. There is no background fill for the input area to maintain the minimalist line-art aesthetic.

### Cards
Cards do not use shadows. They are defined by a background shift to #111111 or a simple 1px hairline border. Images within cards must maintain their original aspect ratios and include generous internal padding (gutter) between the image and text content.

### Navigation
The navigation bar is pinned to the top and uses a high-blur glassmorphism effect (backdrop-filter: blur(20px)) with a 50% opaque midnight background. This allows the sophisticated imagery of the portfolio to bleed through while maintaining legibility.

### Imagery
Photography is a core component. Images should be large-scale, featuring deep shadows and high-contrast lighting. Hover effects on images should be subtle, such as a slow zoom or a slight desaturation to reveal the gold accent color underneath.