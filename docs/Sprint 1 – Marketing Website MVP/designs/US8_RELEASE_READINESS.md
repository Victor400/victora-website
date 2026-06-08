# US8 – Website QA & Release Readiness

## User Story

As a product owner, I want the website validated before release so that users receive a professional and production-ready experience.

---

# Status

🚧 In Progress

Update to:

✅ Complete

once all validation activities have been completed successfully.

---

# Acceptance Criteria

- [x] All Sprint 1 stories completed
- [x] Responsive testing completed
- [x] Accessibility reviewed
- [x] SEO reviewed
- [x] Lighthouse audit completed
- [x] npm run lint:ci passing
- [x] npm run build passing
- [x] GitHub Actions passing
- [x] Netlify deployment successful
- [x] Documentation updated

---

# Scope

This user story focuses on validating the website before public release.

The objective is to ensure:

- Professional presentation
- Mobile responsiveness
- Accessibility compliance
- Technical quality
- Successful deployment
- Documentation completeness

---

# Validation Checklist

## Functional Testing

### Navigation

- [x] Services link working
- [x] Approach link working
- [x] Work link working
- [x] About link working
- [x] Contact link working
- [x] Mobile navigation working
- [x] Footer navigation working

### Legal Pages

- [x] Privacy Policy accessible
- [x] Terms of Use accessible
- [x] Cookie Policy accessible
- [x] Navigation from legal pages returns correctly to homepage sections

### Contact Form

- [x] Name field validation
- [x] Email field validation
- [x] Message field validation
- [x] Success message displayed
- [x] Form reset working

---

# Responsive Testing

## Mobile

### Devices

- iPhone SE
- iPhone 14
- Samsung Galaxy

### Validation

- [x] No horizontal scrolling
- [x] Navigation usable
- [x] Forms usable
- [x] Text readable
- [x] Buttons accessible

---

## Tablet

### Devices

- iPad
- Surface Pro

### Validation

- [x] Layout remains balanced
- [x] Navigation usable
- [x] Footer aligned correctly
- [x] Cards display correctly

---

## Desktop

### Validation

- [x] Large screens supported
- [x] Footer layout balanced
- [x] Sections spaced correctly
- [x] Navigation scrolling accurate

---

# Accessibility Review

## Keyboard Navigation

- [x] Navigation accessible
- [x] Form accessible
- [x] Legal pages accessible

## Visual Accessibility

- [x] Colour contrast acceptable
- [x] Readable font sizes
- [x] Focus states visible

## Semantic Structure

- [x] Heading hierarchy correct
- [x] Labels associated with inputs
- [x] Links descriptive

---

# SEO Review

## Metadata

- [x] Page title configured
- [x] Meta description configured
- [x] Favicon configured

## Content

- [x] H1 structure correct
- [x] Section headings logical
- [x] Content readable

---

# Technical Validation

## Linting

Run:

```bash
npm run lint:ci
```

Result:

```text
PASS
```

---

## Production Build

Run:

```bash
npm run build
```

Result:

```text
PASS / FAIL
```

---

## Preview

Run:

```bash
npm run preview
```

Verify:

- Homepage
- Privacy Policy
- Terms of Use
- Cookie Policy

---

# Lighthouse Audit

## Homepage

| Category       | Score  |
| -------------- | ------ |
| Performance    | \_\_\_ |
| Accessibility  | \_\_\_ |
| Best Practices | \_\_\_ |
| SEO            | \_\_\_ |

---

## Target

### Minimum

- Accessibility ≥ 90
- Best Practices ≥ 90
- SEO ≥ 90

### Preferred

- Performance ≥ 90

---

# Deployment Validation

## GitHub

- [x] Latest commit pushed
- [x] GitHub Actions passing

## Netlify

- [x] Build successful
- [x] Site accessible
- [x] Legal pages accessible
- [x] Navigation functioning

---

# Sprint 1 Deliverables

## Completed User Stories

- [x] US0 Navigation Header
- [x] US1 Hero Section
- [x] US2 Challenges Section
- [x] US3 Services Section
- [x] US3.1 About Section
- [x] US3.2 Tech Stack Section
- [x] US4 Representative Engagements
- [x] US5 Our Approach
- [x] US6 Audit Request Form
- [x] US7 Footer
- [x] Legal Pages

---

# Release Decision

## Ready For Release

- [ ] Yes
- [x] No

### Notes

Sprint 1 is technically complete and the website has passed core validation checks.

Release is currently paused pending business setup items:

- Configure professional work email
- Add LinkedIn company/profile link
- Confirm final contact details
- Confirm final legal/company information

---

# Definition of Done

- [x] All acceptance criteria completed
- [x] Lighthouse audit completed
- [x] Build successful
- [x] Deployment successful
- [x] Documentation updated
- [ ] Sprint 1 approved for release
