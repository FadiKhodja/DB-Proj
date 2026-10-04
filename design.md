# UI-ONLY REDESIGN — MATCH THE PROVIDED MOTEL EL HODNA HTML DESIGN

You are modifying an existing website/application.

Your task is to **redesign the existing UI so that its visual design matches the provided HTML reference exactly in spirit and design language**, while keeping the application's existing structure, architecture, functionality, business logic, routing, state management, data flow, API calls, and user interactions completely unchanged.

The provided HTML reference is the **design source of truth**.

## CRITICAL RULE

**CHANGE DESIGN ONLY. DO NOT CHANGE HOW THE APPLICATION WORKS.**

You must NOT:

* Change the application's functionality.
* Change business logic.
* Change API calls.
* Change database logic.
* Change authentication.
* Change routing.
* Change URL structure.
* Change forms' behavior.
* Change validation logic.
* Change state management.
* Change event handlers unless absolutely necessary for styling.
* Remove existing features.
* Add new features.
* Change existing user flows.
* Change data models.
* Change backend code.
* Replace working components with different functional implementations.
* Rename important props, state variables, routes, APIs, or data structures unnecessarily.
* Modify functionality simply because the reference HTML implements something differently.

The existing application must continue behaving exactly as it does before the redesign.

---

# 1. FIRST — ANALYZE THE EXISTING APPLICATION

Before modifying anything:

1. Inspect the entire existing project.
2. Identify the framework and architecture.
3. Identify the application entry points.
4. Identify all routes/pages.
5. Identify the existing component hierarchy.
6. Identify shared layout components.
7. Identify navigation components.
8. Identify forms and interactive components.
9. Identify tables, cards, modals, dialogs, dropdowns, tabs, buttons, inputs, alerts, badges, etc.
10. Identify the existing responsive behavior.
11. Identify the existing theme/design system.
12. Identify reusable UI primitives already present.

Do NOT immediately rewrite components.

First understand how the current application is constructed.

---

# 2. PRESERVE THE EXISTING COMPONENT STRUCTURE

The existing component architecture is authoritative.

If the application currently has:

* Header
* Sidebar
* Navbar
* Dashboard
* Client pages
* Room pages
* Booking pages
* Forms
* Tables
* Modals
* Cards
* Dialogs
* Authentication screens
* Settings
* etc.

keep those components and their responsibilities.

You may modify their:

* JSX/HTML classes
* CSS
* Tailwind classes
* styling tokens
* spacing
* typography
* colors
* borders
* shadows
* icons
* visual hierarchy
* responsive presentation

but do not redesign the application's underlying architecture.

Think:

> "Same application, completely different visual skin."

NOT:

> "Build a new application inspired by this HTML."

---

# 3. USE THE PROVIDED HTML AS THE VISUAL DESIGN SYSTEM

The reference HTML establishes the visual language.

Recreate this design language throughout the existing application.

The reference uses:

* Warm cream/off-white backgrounds
* Deep terracotta/brown primary color
* Muted sage green secondary color
* Warm orange/amber tertiary accents
* Dark warm text
* Soft beige surface layers
* Rounded cards
* Subtle shadows
* Minimal borders
* Generous but controlled spacing
* Strong typography hierarchy
* Material Symbols icons
* Inter for body/UI text
* Plus Jakarta Sans for headings
* Mobile-first responsive layouts
* Soft backdrop blur where appropriate
* Warm hospitality imagery
* Clean administrative/data interfaces

The overall aesthetic should feel:

**warm + premium + trustworthy + modern + Maghrebi hospitality + professional hotel management software.**

Do NOT make the interface look like a generic SaaS dashboard.

Do NOT introduce:

* Neon colors
* Purple gradients
* Generic blue SaaS styling
* Excessive glassmorphism
* Excessive gradients
* Excessive borders
* Excessive animations
* Heavy dark mode styling
* Sharp rectangular cards everywhere

---

# 4. COLOR SYSTEM

Use the reference color palette as the foundation.

Primary:

```text
primary: #6f331a
primary-container: #8c4a2f
primary-fixed: #ffdbce
primary-fixed-dim: #ffb599
```

Background/surfaces:

```text
background: #fcf9f2
surface: #fcf9f2
surface-container-lowest: #ffffff
surface-container-low: #f6f3ec
surface-container: #f1eee7
surface-container-high: #ebe8e1
surface-container-highest: #e5e2db
surface-dim: #dcdad3
surface-variant: #e5e2db
```

Text:

```text
on-surface: #1c1c18
on-surface-variant: #53433d
```

Secondary:

```text
secondary: #52634a
secondary-container: #d5e9c8
secondary-fixed: #d5e9c8
secondary-fixed-dim: #b9ccad
```

Tertiary:

```text
tertiary: #663a00
tertiary-container: #874f00
tertiary-fixed: #ffdcbd
tertiary-fixed-dim: #ffb86e
```

Error:

```text
error: #ba1a1a
error-container: #ffdad6
```

Adapt these colors to the existing application's theme system rather than scattering hardcoded colors throughout individual components.

Create reusable design tokens where the project architecture allows it.

---

# 5. TYPOGRAPHY

Use:

### Body/UI

```text
Inter
```

### Headings

```text
Plus Jakarta Sans
```

Establish a clear hierarchy similar to the reference:

```text
Headline XL
32px / 40px / 700

Headline XL Mobile
26px / 34px / 700

Headline LG
24px / 32px / 600

Headline MD
20px / 28px / 600

Headline SM
16px / 24px / 600

Body LG
16px / 24px

Body MD
14px / 20px

Body SM
12px / 18px

Label LG
14px / 20px / 600

Label MD
12px / 16px / 500

Label SM
10px / 14px / 600
```

Use typography semantically.

For example:

* Page titles → Plus Jakarta Sans
* Section titles → Plus Jakarta Sans
* Important metrics → Plus Jakarta Sans
* Normal text → Inter
* Labels → Inter
* Table values → Inter
* Small metadata → Inter

---

# 6. BORDER RADIUS

Use the reference's soft rounded aesthetic.

Preferred values:

```text
sm → 4px
md → 8px
lg → 12px
xl → 16px
full → 9999px
```

Most cards should use approximately:

```text
12px–16px
```

Buttons and inputs should generally use:

```text
8px–12px
```

Pills/badges should use:

```text
9999px
```

Do not make every element excessively rounded.

---

# 7. CARDS

Transform existing cards to resemble the reference.

Preferred structure:

```text
warm surface
+ subtle shadow
+ 12–16px radius
+ comfortable padding
+ clear internal hierarchy
```

Example visual direction:

```text
background: #ffffff
border-radius: 12px
box-shadow: subtle low-opacity shadow
```

Avoid heavy borders unless needed for usability.

Cards should feel layered through subtle surface-color differences rather than thick outlines.

---

# 8. PAGE BACKGROUNDS

The main application background should generally use:

```text
#fcf9f2
```

Use slightly darker surface containers for grouping:

```text
#f6f3ec
#f1eee7
#ebe8e1
```

This creates the layered visual hierarchy seen in the reference.

Do not use pure white for the entire application background.

---

# 9. BUTTONS

Primary buttons should visually follow the reference:

```text
background: primary terracotta
text: white
ro
```

