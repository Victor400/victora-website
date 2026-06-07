# US6 – Audit Request Form

## User Story

As a potential client, I want a simple way to contact Victora Technology so that I can discuss my project, business challenges, or technology requirements.

---

# Status

✅ Complete

---

# Description

Create a lead capture form that allows visitors to submit enquiries and request consultations.

The form is designed to support future backend integration and lead management workflows.

---

# Acceptance Criteria

- [x] Name field implemented
- [x] Email field implemented
- [x] Message field implemented
- [x] Submit button implemented
- [x] Client-side validation enabled
- [x] Form submission available
- [x] Ready for backend integration

---

# Delivered Features

## Contact Section

### Badge

```text
Contact Us
```

### Heading

```text
Ready to improve your software delivery?
```

### Supporting Text

Explains how visitors can engage with Victora Technology regarding software quality, delivery challenges, digital transformation initiatives, and technology projects.

---

## Form Fields

### Name

Required text field.

### Email

Required email validation field.

### Message

Required textarea allowing visitors to describe:

- Project requirements
- Business challenges
- Technology goals
- Consultancy enquiries

---

## Call To Action

### Submit Button

```text
Send Enquiry
```

### Behaviour

- Captures form submission
- Displays success message
- Resets form after submission

---

## Success Message

```text
Thank you for your enquiry. Your request has been received successfully. A member of the Victora Technology team will review the information provided and respond as soon as possible.
```

---

# Design Decisions

## Visual Style

- White consultation section
- Clean consultancy-focused design
- Consistent spacing
- Rounded card layout
- Professional form styling

## User Experience

- Clear labels
- Accessible inputs
- Mobile-friendly controls
- Responsive layout
- Visible validation support

---

# Technical Notes

## Component

```text
src/components/AuditRequestForm.jsx
```

## Navigation Integration

The following actions navigate to the Audit Request Form:

### Header Navigation

```text
Contact
```

### Desktop CTA

```text
Start a Conversation
```

### Mobile CTA

```text
Start a Conversation
```

### Future CTAs

Additional consultation and enquiry CTAs can link directly to:

```text
#audit
```

---

# Responsive Behaviour

## Mobile

- Single-column layout
- Full-width submit button
- Optimised spacing

## Tablet

- Balanced spacing
- Centred CTA button

## Desktop

- Two-column layout
- Content left
- Form right

---

# Screenshots

## Desktop

![US6 Desktop](../screenshots/us6-audit-form-desktop.png)

## Tablet

![US6 Tablet](../screenshots/us6-audit-form-tablet.png)

## Mobile

![US6 Mobile](../screenshots/us6-audit-form-mobile.png)

---

# Definition of Done

- [x] Acceptance criteria met
- [x] Client-side validation implemented
- [x] Responsive design verified
- [x] Navigation tested
- [x] Build passing
- [x] Documentation completed
