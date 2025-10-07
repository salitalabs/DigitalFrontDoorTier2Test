# Summit Heating & Cooling Website

Professional HVAC business website for Summit Heating & Cooling - Newark's trusted heating and cooling experts since 1995.

## Features

- 🔥 Emergency Banner with dismissible notification
- 🧭 Sticky Navigation with smooth scrolling
- 💼 Service Showcase with 6 core HVAC services
- ⭐ Trust Section with business statistics
- 🛡️ Service Guarantee Section with 6 guarantees
- ❓ FAQ Section with accordion
- 📞 Contact Section with service areas
- 🔝 Back to Top button
- 📱 Fully responsive design
- ♿ Accessibility features

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm or bun package manager

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   ├── Hero.tsx         # Hero section
│   ├── Services.tsx     # Services grid
│   ├── TrustSection.tsx # Statistics section
│   ├── ServiceGuarantee.tsx  # Guarantees section
│   ├── FAQ.tsx          # FAQ accordion
│   ├── ContactSection.tsx    # Contact information
│   ├── Footer.tsx       # Footer
│   ├── Navigation.tsx   # Header navigation
│   ├── EmergencyBanner.tsx   # Emergency notification
│   └── BackToTop.tsx    # Scroll to top button
├── pages/               # Page components
│   ├── Index.tsx        # Home page
│   └── NotFound.tsx     # 404 page
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── App.tsx              # Main app component
└── main.tsx             # Entry point
```

## Customization

### Colors

Edit `src/index.css` to change the color scheme:

```css
--navy: 213 31% 18%;
--accent: 25 95% 53%;
```

### Content

- **Contact Info**: Update phone number, email, and address in relevant components
- **Service Areas**: Edit `ContactSection.tsx`
- **Services**: Modify `Services.tsx`
- **FAQs**: Update `FAQ.tsx`

## License

© 2025 Summit Heating & Cooling. All rights reserved.
