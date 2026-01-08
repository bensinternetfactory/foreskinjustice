

Build a law firm landing page for a firm specializing in bodily autonomy cases, specifically representing adults who were circumcised as infants without their consent. The site should feel like a native mobile app on phones with smooth transitions and micro-interactions.

**Design System:**

- Primary color: Deep navy/slate (`#0f172a`)
- Accent color: Teal (`#14b8a6`)
- Typography: Playfair Display (serif) for headings, Inter (sans-serif) for body
- Dark, moody aesthetic with high contrast white text
- Mobile-first, app-like feel with everything fitting within viewport heights


**Hero Section (Full Screen - 100vh):**

- Background: Softly lit newborn baby image at 15% opacity with dark overlay
- Headline (large, bold, white, serif): "They Took Your Foreskin. We'll Take Their Money."
- Body copy (white, muted): "You were strapped down. You screamed. And someone cut off 20,000 nerve endings from your body—without your permission. Your foreskin wasn't a birth defect. It was stolen. Now it's time to hold them accountable."
- CTA Button (teal): "Get What You're Owed"
- Bouncing scroll indicator arrow at bottom


**Intake Wizard (Fullscreen Overlay, Mobile App Style):**
A 7-step wizard that slides in from the bottom. Each step shows one input at a time with slide transitions (left/right based on navigation direction). Progress shown with animated pill indicators at top.

Steps:

1. "How old are you now?" - Number input, placeholder "Enter your age"
2. "How old were you when you were circumcised?" - Select options: "Infant (0-1 years)", "Child (2-12 years)", "Teenager (13-17 years)", "Adult (18+)", "I don't know"
3. "Did you consent to the procedure?" - Select options: "No, I was too young to consent", "No, I explicitly said no", "I was not informed of the risks", "Other circumstances"
4. "How has this affected your life?" - Textarea, placeholder "Share your experience (optional)"
5. "What state do you live in?" - Text input, placeholder "e.g., California"
6. "What's your full name?" - Text input, placeholder "Enter your full name"
7. "What's your email address?" - Email input, placeholder "Enter your email"


**Results/Confirmation Screen:**

- Checkmark icon with "You're In Good Hands" heading
- Case ID displayed (e.g., "Case ID: #FC-2024-7842")
- Attorney photo (professional headshot of a male attorney)
- Attorney name: "Marcus J. Reid, Esq."
- Credentials: "Senior Partner • Bodily Autonomy Division • 15+ Years Experience"
- Message: "Marcus will personally review your case and contact you within 24 hours."
- Teal "Call Now" button with phone icon: "(800) 555-0199"
- Secondary "Close" button


**Why Us Section:**
Heading: "Why Families Trust Us"
Three cards with icons:

1. Shield icon - "Proven Track Record" - "Over $50M recovered for victims of non-consensual procedures."
2. Users icon - "Compassionate Team" - "We understand the emotional weight. You're not just a case number."
3. Scale icon - "No Fee Unless We Win" - "Zero upfront costs. We only get paid when you get justice."


**Process Section:**
Heading: "How It Works"
Subheading: "Three simple steps to justice"
Three numbered steps:

1. "Free Consultation" - "Tell us your story. We'll evaluate your case at no cost."
2. "Build Your Case" - "Our team gathers evidence and builds a compelling argument."
3. "Get Compensated" - "We fight for maximum compensation for your suffering."


**FAQ Section:**
Heading: "Common Questions"
Accordion items:

1. "Is there a statute of limitations?" - "Statutes of limitations vary by state, and many states have exceptions for cases involving minors or delayed discovery. Contact us for a free evaluation of your specific situation."
2. "How much does it cost?" - "Nothing upfront. We work on a contingency basis, meaning we only get paid if we win your case. Our fee is a percentage of your settlement."
3. "What compensation can I expect?" - "Compensation varies based on factors like medical expenses, emotional distress, and loss of bodily function. Our clients have received settlements ranging from $50,000 to over $1 million."
4. "Will my case be public?" - "We understand the sensitive nature of these cases. Many cases are settled confidentially, and we always prioritize your privacy throughout the process."


**Footer:**

- Logo/firm name: "Foreskin Justice"
- Tagline: "Fighting for bodily autonomy"
- Copyright: "2024 Foreskin Justice Law Group. All rights reserved."
- Disclaimer: "This website is for informational purposes only and does not constitute legal advice."


**Technical Requirements:**

- Next.js App Router
- Tailwind CSS with CSS variables for theming
- Framer Motion or CSS transitions for smooth animations
- Mobile-first responsive design
- Inputs should have large touch targets (h-14), rounded corners (rounded-2xl), focus ring animations
- Select options should auto-advance to next step on selection
- Wizard should have back/forward navigation with keyboard support (Enter to advance)
- All sections should scroll smoothly with snap-like behavior