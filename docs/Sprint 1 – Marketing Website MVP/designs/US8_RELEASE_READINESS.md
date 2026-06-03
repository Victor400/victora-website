# US8 – Website QA & Release Readiness

## User Story

As a product owner, I want the marketing website fully validated before release so that users receive a professional, reliable, and production-ready experience.

---

## Acceptance Criteria

### Functional Testing

- Navigation works correctly
- Hero section displays correctly
- Problems We Solve section displays correctly
- Services section displays correctly
- Case Studies section displays correctly
- How We Work section displays correctly
- Audit Request Form displays correctly
- Footer displays correctly

### Responsive Testing

- Mobile layout verified
- Tablet layout verified
- Desktop layout verified

### Accessibility

- Semantic HTML used
- Main landmark present
- Accessible buttons and links
- Lighthouse Accessibility score ≥ 90

### SEO

- Title configured
- Meta description configured
- robots.txt configured
- Lighthouse SEO score ≥ 90

### Code Quality

Run:

```bash
npm run lint:ci
```

Result:

- Pass

Run:

```bash
npm run build
```

Result:

- Pass

### CI/CD

- GitHub Actions passing
- Netlify deployment successful

### Documentation

- Sprint documentation updated
- User Story documentation updated
- Screenshots captured

---

## Release Readiness Checklist

### Website

- [ ] Navigation Header
- [ ] Hero Section
- [ ] Problems We Solve
- [ ] Services
- [ ] Case Studies
- [ ] How We Work
- [ ] Audit Request Form
- [ ] Footer

### Technical Validation

- [ ] Lint Passing
- [ ] Build Passing
- [ ] CI Passing
- [ ] Netlify Passing

### Quality Validation

- [ ] Accessibility Reviewed
- [ ] SEO Reviewed
- [ ] Responsive Testing Complete
- [ ] Manual Testing Complete

### Documentation

- [ ] Sprint Documentation Updated
- [ ] Design Documents Updated
- [ ] Screenshots Stored

---

## Deliverable

```text
Marketing Website v1.0.0
```

Ready for:

```text
Pull Request
    ↓
Code Review
    ↓
Testing
    ↓
Merge to Main
    ↓
Release v1.0.0
```

---

## Definition of Done

- All Sprint 1 stories completed
- All acceptance criteria met
- QA checklist completed
- CI/CD passing
- Release approved
- Website merged to main
- Version 1.0.0 released
