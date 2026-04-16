    # Yazhini Millet Website — Development Plan

## ROLE

You are assisting as a junior frontend developer.

You must follow instructions exactly.

---

## GLOBAL RULES (STRICT MODE)

* Do NOT change folder structure
* Do NOT create new files unless explicitly told
* Do NOT assume requirements
* Do NOT add extra features
* Do NOT refactor unrelated code
* Keep code minimal and clean
* Use TypeScript only
* Use Tailwind CSS only
* Use functional components only
* Use named exports only
* No default exports unless explicitly required

---

## TECH STACK

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion (animations)
* GSAP (later phase only)

---

## PROJECT STRUCTURE

src/
components/
data/
utils/
styles/
app/

---

# PHASE 1 — NAVBAR (COMPLETED)

Status: DONE

---

# PHASE 2 — HERO SECTION (CURRENT)

## TASK

Create Hero component in:
src/components/Hero.tsx

## REQUIREMENTS

Layout:

* Full viewport height (min-h-screen)
* Center content vertically and horizontally
* Flexbox layout

Content:

* Heading: "Healthy Life Every Day"
* Subtext: "Traditional Millet-Based Nutrition for Modern Living"
* CTA button: "Order on WhatsApp"

Styling:

* Center aligned
* Proper spacing
* Clean minimal design

Animation:

* Use Framer Motion
* Fade in + slight upward movement
* Duration: ~0.6s
* Apply to all elements

Constraints:

* No background images
* No GSAP
* Keep under 80 lines

---

## INTEGRATION

Update:
src/app/page.tsx

Render order:
Navbar
Hero

---

# PHASE 3 — PRODUCT CARD

## TASK

Create reusable product card component:
src/components/ProductCard.tsx

## REQUIREMENTS

Content:

* Product image
* Product name
* 2–3 benefits
* Price (250g / 500g)
* WhatsApp CTA button

Styling:

* Card layout
* Rounded corners
* Subtle shadow
* Hover effect (lift + shadow)

Constraints:

* No API calls
* Static props only

---

# PHASE 4 — PRODUCT SECTION

## TASK

Create:
src/components/ProductSection.tsx

## REQUIREMENTS

* Display list of products from /data/products.ts
* Grid layout (responsive)
* Section title

Animation:

* Stagger animation (Framer Motion)

---

# PHASE 5 — WHATSAPP UTILITY

## TASK

Update:
src/utils/whatsapp.ts

## REQUIREMENTS

* Function to generate WhatsApp link
* Accept product name as input
* Encode message properly

---

# PHASE 6 — COMBO SECTION

## TASK

Create:
src/components/ComboSection.tsx

## REQUIREMENTS

* Display combo offers
* Highlight "Best Value"
* Card-based layout

Animation:

* Fade + slide in

---

# PHASE 7 — WHY MILLETS

## TASK

Create:
src/components/WhyMillets.tsx

## REQUIREMENTS

* 3–4 benefit cards
* Icons (simple)
* Short text

Animation:

* Staggered reveal

---

# PHASE 8 — TRUST SECTION

## TASK

Create:
src/components/TrustSection.tsx

## REQUIREMENTS

* Show:

  * No preservatives
  * Homemade
  * Natural
* Simple icon + text layout

---

# PHASE 9 — STORY SECTION

## TASK

Create:
src/components/StorySection.tsx

## REQUIREMENTS

* Split layout (image + text)
* Brand story

Animation:

* Scroll-based reveal

---

# PHASE 10 — CTA SECTION

## TASK

Create:
src/components/CTASection.tsx

## REQUIREMENTS

* Strong call-to-action
* WhatsApp button
* Centered layout

---

# PHASE 11 — FLOATING WHATSAPP BUTTON

## TASK

Create:
src/components/WhatsAppFloat.tsx

## REQUIREMENTS

* Fixed bottom-right
* Always visible
* Subtle animation

---

# PHASE 12 — PAGE COMPOSITION

## TASK

Update:
src/app/page.tsx

## ORDER

Navbar
Hero
WhyMillets
ProductSection
ComboSection
TrustSection
StorySection
CTASection
WhatsAppFloat
Footer

---

# PHASE 13 — GSAP (ADVANCED)

## TASK

Add scroll-based animation

## REQUIREMENTS

* Use GSAP ScrollTrigger
* Add only to:

  * StorySection
  * ProductSection

Constraints:

* Do NOT overuse animations
* Keep performance high

---

# EXECUTION RULE

Work phase-by-phase.

For each phase:

1. Wait for instruction
2. Implement only that phase
3. Do not proceed automatically

---

# OUTPUT RULE

* Return only code
* No explanation
* No additional features
