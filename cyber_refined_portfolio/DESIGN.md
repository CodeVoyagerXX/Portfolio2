---
name: Cyber-Refined Portfolio
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c2caad'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8c9479'
  outline-variant: '#424a33'
  surface-tint: '#9bd900'
  primary: '#ffffff'
  on-primary: '#243600'
  primary-container: '#b1f800'
  on-primary-container: '#4d6e00'
  inverse-primary: '#486800'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#ffffff'
  on-tertiary: '#313030'
  tertiary-container: '#e5e2e1'
  on-tertiary-container: '#656464'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#b1f800'
  primary-fixed-dim: '#9bd900'
  on-primary-fixed: '#131f00'
  on-primary-fixed-variant: '#354e00'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c9c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  headline-xl:
    fontFamily: Sora
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
  caption:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style
This design system is engineered for a high-end Full Stack Software Engineer. The brand personality is **Unique & Technical**, blending the raw aesthetics of terminal-based development with the polished sophistication of modern SaaS products. 

The visual direction combines **Glassmorphism** and **Minimalism** with a high-contrast neon accent. It evokes a sense of "digital craftsmanship"—where the precision of code meets the fluidity of user experience. The interface should feel like a high-end development environment: dark, focused, and data-driven, but elevated through soft blurs and depth.

The emotional response should be one of **trust in technical expertise** and **aesthetic precision**.

## Colors
The palette is rooted in a "Deep Dark" philosophy to maximize the vibrance of the neon green accent.

- **Primary (#B6FF00):** A high-energy neon green used sparingly for calls-to-action, terminal prompts, and critical status indicators.
- **Surface Tiers:** Backgrounds utilize a near-black (#0D0D0D) to provide maximum contrast, while cards and containers use a slightly lighter grey (#1A1A1A) with glassmorphic transparency.
- **Accents:** Occasional use of "Code Blue" or "Syntax Purple" can be used within code snippets, but should not detract from the primary neon green.
- **Text:** Primary text is off-white (#F5F5F5) to reduce eye strain against the dark background, while secondary text uses a muted grey.

## Typography
The typography strategy employs a "Modern Geometric x Developer Mono" pairing. 

**Sora** is used for massive, impactful headlines to provide a professional and futuristic feel. Its wide stance and geometric clarity contrast beautifully with the technical nature of the content.

**JetBrains Mono** is the workhorse for all body text, labels, and UI elements. By using a high-quality monospaced font for standard text, the design reinforces the engineer's identity. 

**Key Rules:**
- Use `headline-xl` for hero sections with tight letter-spacing.
- All interactive labels and tags must use `label-mono` for a "system output" appearance.
- Code blocks should strictly use JetBrains Mono with syntax highlighting that complements the primary neon green.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop for controlled readability, transitioning to a fluid model on mobile.

- **Grid:** A 12-column grid is used for desktop (1280px max-width). Use intentional "dead space" or large margins to emphasize technical precision.
- **Rhythm:** An 8px base unit drives all padding and margins.
- **Sectioning:** Large vertical gaps (`section-gap`) create a cinematic scrolling experience, allowing each project or skill set to breathe.
- **Breakpoints:**
  - **Desktop:** 1280px+ (12 columns)
  - **Tablet:** 768px - 1024px (8 columns, margins reduce to 40px)
  - **Mobile:** <768px (4 columns, margins reduce to 20px, headlines scale down)

## Elevation & Depth
Depth is achieved through **Glassmorphism** rather than traditional shadows. This keeps the dark theme feeling "airy" and modern.

1.  **Base Layer:** The darkest #0D0D0D background.
2.  **Surface Layer:** Cards use a semi-transparent fill (`rgba(255, 255, 255, 0.03)`) with a `backdrop-filter: blur(12px)`.
3.  **Border Definition:** Instead of shadows, use a 1px solid border (`rgba(255, 255, 255, 0.08)`) to define element edges.
4.  **Glow Effects:** Critical elements (like the active tab or primary button) utilize a soft, 20% opacity neon green outer glow to simulate a light-emitting diode (LED) effect.

## Shapes
The shape language is **Soft (0.25rem)**. While the brand is technical, overly sharp corners can feel aggressive or dated (Brutalist). 

- **Small Components:** Checkboxes, tags, and small buttons use `0.25rem`.
- **Large Components:** Project cards and containers use `rounded-lg` (0.5rem) to maintain a refined, modern look.
- **Interactive Elements:** Buttons never go full-pill; they remain slightly rectangular to preserve the "structured" dev aesthetic.

## Components

### Buttons
- **Primary:** Solid #B6FF00 background with black text. No border. On hover, add a subtle green outer glow.
- **Ghost:** Transparent background with a 1px border of #B6FF00. Neon green text.

### Cards (Project/Service)
- Use the glassmorphic style (blur + low-opacity fill). 
- Headers inside cards should use a "Terminal Prompt" prefix (e.g., `> Project_Name`).

### Chips & Tags
- Small, rectangular with `label-mono` typography. 
- Background: `rgba(182, 255, 0, 0.1)` (10% Primary).
- Border: 1px solid `rgba(182, 255, 0, 0.3)`.

### Input Fields
- Underline-only or subtle glassmorphic fill. 
- The cursor should be a blinking block (inspired by terminal editors) when focused.

### Technical Elements
- **Line Numbers:** Use for section descriptions or alongside vertical borders to mimic a code editor.
- **Breadcrumbs:** Format as file paths (e.g., `root / projects / project-alpha`).