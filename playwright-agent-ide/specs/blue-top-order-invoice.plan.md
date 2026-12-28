# Blue Top Order Invoice Test Plan

## Application Overview

AutomationExercise exposes an order confirmation page and an invoice download after checkout. This scenario checks the observable completed-order state and that the invoice can be downloaded for the provided order route.

## Test Scenarios

### 1. Blue Top order confirmation

**Seed:** None; the test navigates directly to the supplied confirmation URL.

#### 1.1. download-invoice-for-confirmed-order

**File:** `tests/blue-top-order-invoice.spec.ts`

**Preconditions:** The practice site serves order confirmation route `/payment_done/500`. The test does not create another order.

**Steps:**
  1. Open the order confirmation page for order 500.
    - expect: the page shows the heading `Order Placed!` and confirmation message `Congratulations! Your order has been confirmed!`
  2. Download the invoice.
    - expect: a file named `invoice.txt` is downloaded
    - expect: the invoice states the total purchase amount is 500

**Side effects and limits:** Read-only apart from downloading the invoice into the test output directory. The route is the one used for the completed Blue Top practice order; the confirmation page itself does not display the product name.
