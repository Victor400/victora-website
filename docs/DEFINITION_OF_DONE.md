# Victora Technology - Definition of Done (DoD)

## Purpose

This document defines the minimum quality standards required before any User Story can be moved to **Done**.

A User Story must pass through:

Backlog
↓
Sprint
↓
In Progress
↓
Code Review
↓
Testing
↓
Done

Stories must not move directly from In Progress to Done.

---

# Workflow

## Backlog

Story identified and prioritised.

### Entry Criteria

- User Story written
- Acceptance Criteria defined
- Added to Product Backlog

---

## Sprint

Story selected for current sprint.

### Entry Criteria

- Sprint Planning completed
- Story assigned to sprint

---

## In Progress

Development work has started.

### Entry Criteria

- Branch created
- Development started

### Required Activities

- Component development
- Styling implementation
- Documentation updates
- Local validation

---

## Code Review

Development completed and ready for review.

### Code Review Checklist

#### Functionality

- [ ] Feature works as expected
- [ ] Acceptance criteria satisfied
- [ ] No broken functionality

#### Code Quality

- [ ] Clean code structure
- [ ] Consistent naming conventions
- [ ] No unused code
- [ ] No console errors

#### Accessibility

- [ ] Semantic HTML used
- [ ] Keyboard accessible
- [ ] Colour contrast acceptable

#### SEO

- [ ] Page title present
- [ ] Meta description present
- [ ] Appropriate heading structure

#### Responsiveness

- [ ] Mobile tested
- [ ] Tablet tested
- [ ] Desktop tested

#### Documentation

- [ ] Story notes updated
- [ ] Sprint documentation updated if required

### Exit Criteria

All Code Review checklist items completed.

Move:

In Progress
↓
Code Review

Code Review
↓
Testing

---

## Testing

Feature is validated and ready for release.

### Manual Testing Checklist

#### Functional Testing

- [ ] Feature loads correctly
- [ ] User interaction works
- [ ] Expected results achieved

#### Responsive Testing

- [ ] Mobile view validated
- [ ] Tablet view validated
- [ ] Desktop view validated

#### Browser Testing

- [ ] Chrome
- [ ] Edge

#### Build Validation

Run:

npm run lint:ci

Result:

- [ ] Passed

Run:

npm run build

Result:

- [ ] Passed

#### CI/CD Validation

- [ ] GitHub Actions passed
- [ ] Netlify deployment succeeded

#### Lighthouse Validation

Target Scores:

- [ ] Performance > 80
- [ ] Accessibility > 90
- [ ] Best Practices > 90
- [ ] SEO > 90

### Exit Criteria

All Testing checklist items completed.

Move:

Testing
↓
Done

---

# Definition of Done

A User Story is considered Done only when:

- [ ] Acceptance Criteria met
- [ ] Code Review completed
- [ ] Manual Testing completed
- [ ] Responsive Testing completed
- [ ] Accessibility reviewed
- [ ] SEO reviewed
- [ ] Lint passed
- [ ] Build passed
- [ ] GitHub Actions passed
- [ ] Netlify deployment passed
- [ ] Documentation updated

---

# US1 Example

## US1 – Hero Section

### Acceptance Criteria

- [x] Clear headline focused on business outcomes
- [x] CTA button visible above fold
- [x] Responsive on mobile and desktop
- [x] Fast loading layout

### Code Review

- [x] Completed

### Testing

- [x] Completed

### CI/CD

- [x] Passed

### Status

Done

---

# Quality Principle

If any checklist item is incomplete:

The User Story remains in:

- In Progress
- Code Review
- Testing

and must not be moved to Done.

Done means production-ready.
