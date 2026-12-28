# Flipkart iPhone 17 Pro search plan

## Application Overview

Flipkart search returns a paginated list of phone listings. This test checks the result ranges and logs each product title. Result totals and ordering are live values and can change between visits.

## Test Scenarios

### 1. Flipkart search

**Seed:** `tests/seed.spec.ts`

#### 1.1. flipkart-search

**File:** `tests/flipkart-search.spec.ts`

**Steps:**

1. Open the Flipkart storefront and dismiss the optional login dialog if it appears.
   - expect: the storefront search textbox is available.
2. Search for `iphone 17 pro`.
   - expect: the URL is a Flipkart search route for the query.
   - expect: a visible result summary names the query and gives the current result range.
3. Read each result page and follow `Next` until it is absent.
   - expect: each page contains the number of product cards stated by its range.
   - expect: ranges continue without gaps, every product title is available, and titles are logged.
   - expect: on the final page, the collected count matches the result summary.

## Preconditions and test data

- Use a fresh unauthenticated browser context and synthetic query text.
- No account, location, or purchase action is required.
- Do not hard-code result counts or product names; derive the page ranges from the visible summary.

## Assumptions and limits

- The test covers the currently listed search results, not a fixed catalog snapshot.
- Flipkart may show a login dialog on the storefront; dismissing it does not submit account information.
- A live access challenge, network failure, or changed page structure can block this external smoke test.
