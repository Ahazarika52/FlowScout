# Product Review Test Plan

## Application Overview

The product details page for Blue Top lets a visitor submit a review using their name, email address, and review text. The test checks the form's visible success confirmation and captures the page after submission.

## Test Scenarios

### 1. Product review

**Seed:** None; the page object navigates directly to the supplied product URL.

#### 1.1. submit-review-and-capture-product-page

**File:** `tests/product-review.spec.ts`

**Preconditions:** Product 1 is Blue Top. Use synthetic reviewer information with an `example.test` email address.

**Steps:**
  1. Open the Blue Top product details page.
    - expect: the `Blue Top` heading and review fields are visible
  2. Enter synthetic reviewer details and submit a review.
    - expect: `Thank you for your review.` becomes visible
  3. Capture a full-page screenshot.
    - expect: the screenshot is saved to the test output directory as `product-review-submitted.png`

**Side effects and limits:** Submitting the form may publish a review on the shared AutomationExercise practice site. This was not submitted during reconnaissance. The success message exists in the page markup but its post-submit visibility has not yet been verified against a live submission.
