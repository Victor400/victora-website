# US1 - Hero Section

## Epic

Epic 1 - Marketing Website Foundation

---

## User Story

As a visitor, I want to immediately understand what Victora Technology does so that I can quickly determine whether the company can help solve my business challenges.

---

## Acceptance Criteria

- Clear headline focused on business outcomes
- CTA button visible above the fold
- Responsive on mobile and desktop
- Fast loading layout
- Accessible and SEO-friendly structure

---

## Wireframe

```text
----------------------------------------------------
                Victora Technology
----------------------------------------------------

 Build Reliable Software Systems That Scale
 With Your Business

 Victora Technology helps organisations improve
 software quality, streamline delivery processes,
 and modernise technology platforms.

 [ Request System Audit ]
 [ Explore Services ]

 ✓ QA Consultancy
 ✓ DevOps & Cloud
 ✓ Digital Transformation
 ✓ Maintenance & Support

----------------------------------------------------
```

---

## Technical Notes

### Component

```text
src/components/Hero.jsx
```

### Parent Component

```text
src/main.jsx
```

### Styling

```text
Tailwind CSS
```

### Key Features

- Responsive layout
- Mobile-first design
- Hero CTA section
- Business-focused messaging
- Trust indicators

### Dependencies

- React 19
- Vite 8
- Tailwind CSS 4

---

## Accessibility Notes

- Main landmark implemented
- Semantic HTML used
- Accessible buttons
- Responsive design validated

---

## SEO Notes

- Meta description added
- Page title configured
- robots.txt created

---

## Testing Evidence

### Local Validation

```bash
npm run lint:ci
npm run build
```

Result:

```text
PASS
```

### CI/CD Validation

GitHub Actions:

```text
PASS
```

Netlify Deployment:

```text
PASS
```

### Lighthouse Results

Performance: 100 (local development environment)

Accessibility: 100

Best Practices: 100

SEO: 100

Notes:

- Chrome extensions affected Performance score.
- Re-test after production deployment.

---

## Screenshots

### Desktop

![US1 Hero Desktop](../screenshots/us1-hero-desktop.png)

### Tablet

![US0 Hero Tablet](../screenshots/us1-hero-tablet.png)

### Mobile

![US0 Hero Mobile](../screenshots/us1-hero-mobile.png)

---

## Status

Code Review: Complete

Testing: Complete

Deployment: Complete

Status: Done
