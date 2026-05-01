---
name: Joyful Discovery
colors:
  surface: '#fff9ed'
  surface-dim: '#dfd9ce'
  surface-bright: '#fff9ed'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f9f3e7'
  surface-container: '#f3ede1'
  surface-container-high: '#ede8dc'
  surface-container-highest: '#e8e2d6'
  on-surface: '#1d1c15'
  on-surface-variant: '#3e484f'
  inverse-surface: '#333029'
  inverse-on-surface: '#f6f0e4'
  outline: '#6e7980'
  outline-variant: '#bdc8d0'
  surface-tint: '#006687'
  primary: '#006687'
  on-primary: '#ffffff'
  primary-container: '#47c1f5'
  on-primary-container: '#004c66'
  inverse-primary: '#74d1ff'
  secondary: '#705d00'
  on-secondary: '#ffffff'
  secondary-container: '#fdd73b'
  on-secondary-container: '#715d00'
  tertiary: '#006e29'
  on-tertiary: '#ffffff'
  tertiary-container: '#69c975'
  on-tertiary-container: '#00521d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c1e8ff'
  primary-fixed-dim: '#74d1ff'
  on-primary-fixed: '#001e2b'
  on-primary-fixed-variant: '#004d67'
  secondary-fixed: '#ffe173'
  secondary-fixed-dim: '#e8c426'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#554500'
  tertiary-fixed: '#96f89f'
  tertiary-fixed-dim: '#7bdb85'
  on-tertiary-fixed: '#002107'
  on-tertiary-fixed-variant: '#00531d'
  background: '#fff9ed'
  on-background: '#1d1c15'
  surface-variant: '#e8e2d6'
typography:
  display-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.5'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin: 32px
---

## Brand & Style
The brand personality is a gentle guide—cheerful, patient, and full of wonder. Designed specifically for the developmental needs of Vietnamese preschoolers (ages 1-5), the interface prioritizes immediate visual feedback and high-contrast recognition to support early cognitive development. 

The design style is **Tactile / Skeuomorphic** with a modern, clean execution. It leverages physical metaphors that children recognize: wooden blocks for containers, soft clouds for navigational elements, and "squishy" buttons that look pressable. This approach reduces the abstraction of digital interfaces, making the EdTech experience feel like a digital extension of physical play. The tone is relentlessly encouraging, using bold visuals and soft textures to create a safe, celebratory learning environment.

## Colors
The palette utilizes vibrant, saturated pastels that provide high visual energy without being overstimulating. 

- **Primary (Sky Blue):** Used for main actions and cloud-based metaphors.
- **Secondary (Sunny Yellow):** Used for rewards, highlights, and interactive "stars."
- **Tertiary (Leaf Green):** Used for success states and natural metaphors like grass or trees.
- **Neutral (Creamy White):** A warm off-white background reduces eye strain compared to pure white and enhances the "wooden" or "paper" feel of the UI.

To maintain high accessibility for young eyes, every interactive element is encased in a high-contrast dark border (#2D3436) to clearly define clickable boundaries against the pastel fills.

## Typography
This design system uses **Plus Jakarta Sans** for its friendly, open apertures and geometric, rounded qualities that mimic early childhood handwriting guides. 

Typography is scaled significantly larger than standard applications to accommodate developing motor skills and limited reading ability. Text is treated as a visual anchor; headlines are exceptionally bold to stand out against busy, colorful backgrounds. Tracking is slightly loosened on body text to improve legibility for early readers and their parents.

## Layout & Spacing
The layout follows a **Fixed Grid** model on larger screens and a **Fluid Content** model on mobile devices, emphasizing large touch targets. 

A 4-column grid is used for tablets (the primary device for this age group), with wide gutters (24px) to prevent accidental taps. Vertical rhythm is generous; elements are given significant "breathing room" to keep the focus on one task at a time. The spacing philosophy is "chunky"—avoiding tight clusters in favor of distinct, easily identifiable zones of interaction.

## Elevation & Depth
Depth is not communicated through realistic lighting or blurs, but through **Chunky 3D Layering**. 

Elements utilize a "block-shadow" technique: a solid, offset fill (4px to 8px) that mimics the side of a wooden block. 
- **Resting state:** Elements have a 4px-8px bottom-offset solid shadow.
- **Active/Pressed state:** The shadow disappears, and the element translates downward on the Y-axis by the same amount, simulating a physical button being pushed into a frame.
- **Overlay depth:** Background elements are often "Cloud" shapes with soft, low-opacity white glows, while foreground interactive elements use the high-contrast dark borders to pop forward.

## Shapes
The shape language is defined by extreme softness. There are no sharp corners in this design system. 

The primary radius is **32px (rounded-3xl)** or **full (pill)**. This replicates the safety of toys designed for toddlers. Containers often use irregular "blob" or "cloud" shapes rather than perfect rectangles to create a more organic, whimsical feel. Borders are consistently thick (3px to 4px) to ensure every shape is clearly contained and separated from the background.

## Components

### Buttons
"Chunky" 3D buttons are the core of the system. They must feature a thick dark outline and a solid-color offset shadow. When tapped, the button moves "down" into the shadow space. Use primary blue for "Go" and green for "Correct."

### Cards & Boards
Content containers are styled like "Wooden Boards" (light tan/cream fill with a subtle wood grain texture) or "Clouds" (white with soft blue outlines). Boards should use the largest border-radius (rounded-4xl).

### Progress Indicators
Progress is shown through "Pathways"—a series of stepping stones or dots that fill with color and "bounce" when a child completes a step.

### Selection States
Checkboxes and radio buttons are replaced by large, toggleable picture tiles. A selected state is indicated by a thick, bright yellow "halo" or glow effect and a large green checkmark icon appearing in the corner.

### Feedback Elements
Large, full-screen animated overlays (characters or stars) appear for successes, utilizing the tertiary green and secondary yellow to provide immediate emotional rewards.