<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Documentation: Vibe Portfolio

This document serves as the source of truth for the development and design of the personal portfolio for **Adesida Mofeoluwa**.

## 🎯 Purpose
1. **Identity**: Clearly present who Adesida Mofeoluwa is and what they’ve done.
2. **Conversion**: Encourage users to join the newsletter (Primary Goal).

## ⚙️ Technical Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS (v4)
- **Language**: TypeScript
- **Deployment**: Static site (Frontend only)

## 🎨 Design System (Strict)
### Colors
- **Background**: White (`#FFFFFF`)
- **Text**: Black (`#000000`)
- **Accent**: Violent Red (`#FF0000`)
  - *Usage*: ONLY for buttons, links, and key highlights.

### Typography
- **Headings**: 'Khand', sans-serif (Bold, Strong)
- **Body**: 'Switzer', sans-serif (Clean, Readable)
- **Font Link**: `https://api.fontshare.com/v2/css?f[]=switzer@400&f[]=khand@700&display=swap`

### Guidelines
- **Minimalism**: High contrast, lots of whitespace, zero clutter.
- **Boldness**: Large typography, strong presence.
- **Simplicity**: Avoid complex layouts, animations, or unnecessary sections.

## 🧱 Page Structure
1. **Home (/)**:
   - Hero Section: Bold statement + Name.
   - Newsletter CTA: Email capture (Frontend only).
   - Minimal Supporting: Concise "What I do" section.
2. **About (/about)**:
   - Simple text-based layout.
   - Focus on readability and personal story.
3. **Projects (/projects)**:
   - Minimal grid/list of selected works.
   - Title, short description, and link.

## 🚫 Critical Restrictions
- No backend/database integration for the newsletter form (UI only).
- No complex animations.
- No dark mode or extra features.
- No secondary colors beyond the red accent.

## 🧠 Maintenance Notes
- Always prioritize the simpler option.
- Ensure 30% visual noise reduction in all new components.
- Maintain consistent spacing and typography hierarchy.
