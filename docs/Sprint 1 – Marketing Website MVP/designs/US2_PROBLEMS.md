# US2 – Problems We Solve

## Status

✅ Complete

---

## User Story

As a business owner, I want to quickly recognise the challenges Victora Technology solves so that I can determine whether the company can help my organisation.

---

## Acceptance Criteria

- [x] 4–6 business pain points displayed
- [x] No technical jargon used
- [x] Clearly relatable to business owners
- [x] Responsive design implemented
- [x] Consistent card design
- [x] Clear section heading and supporting text

---

## Wireframe

### Desktop

```text
Problems We Solve

Helping businesses overcome the challenges that slow growth,
increase costs, and impact customer satisfaction.

┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ Problem 1   │ │ Problem 2   │ │ Problem 3   │
└─────────────┘ └─────────────┘ └─────────────┘

┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ Problem 4   │ │ Problem 5   │ │ Problem 6   │
└─────────────┘ └─────────────┘ └─────────────┘
```

---

## Problems Displayed

1. Projects take longer than expected
2. Software issues reach customers
3. Manual processes waste valuable time
4. Systems struggle as the business grows
5. Poor visibility into delivery progress
6. Operational costs keep rising

---

## Technical Notes

### Component

```text
src/components/Problems.jsx
```

### Technologies

- React
- Vite
- Tailwind CSS

### Features Implemented

- Responsive grid layout
- Six problem cards
- Business-focused messaging
- Hover effects
- Mobile responsive design

---

## Responsive Behaviour

### Desktop

Three-column grid layout.

### Tablet

Two-column grid layout.

### Mobile

Single-column layout.

---

## Testing

### Manual Testing

- [x] Desktop tested
- [x] Tablet tested
- [x] Mobile tested
- [x] Responsive layout verified

### Build Validation

```bash
npm run lint:ci
npm run build
```

Result:

```text
PASS
```

---

## Screenshots

### Desktop

![US2 Desktop](../screenshots/us2-problems-desktop.png)

### Tablet

![US2 Tablet](../screenshots/us2-problems-tablet.png)

### Mobile

![US2 Mobile](../screenshots/us2-problems-mobile.png)

---

## Definition of Done

- [x] Acceptance criteria met
- [x] Responsive design verified
- [x] Lint passing
- [x] Build passing
- [x] Documentation completed
