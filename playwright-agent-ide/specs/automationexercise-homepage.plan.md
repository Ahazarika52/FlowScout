# AutomationExercise Home Page Test Plan

## Scope and observed state

- **Route:** `https://automationexercise.com/`
- **Title:** `Automation Exercise`
- **Access:** Public page; no account was logged in.
- **Goal:** Cover the home page shell, its main navigation, and a representative featured-product journey.

## Surface map

| Page section | Controls and content observed | Evidence and limits |
| --- | --- | --- |
| Header | Home, Products, Cart, Signup / Login, Test Cases, API Testing, Video Tutorials, Contact us | Snapshot exposed routes; external Video Tutorials points to YouTube. |
| Hero | `AutomationExercise`, practice-site heading, Test Cases and APIs list buttons, carousel indicators and arrows | Visible in the page snapshot; carousel behavior was not exercised. |
| Category and Brands | Women, Men, Kids category links; brand links including Polo | Links were visible. Category expansion and brand navigation were not exercised. |
| Features Items | 34 product cards; Blue Top is first, priced Rs. 500, with View Product and Add to cart controls | View Product reached `/product_details/1`. Add to cart showed an `Added!` confirmation; View Cart opened `/view_cart` with Blue Top, quantity 1, Rs. 500. |
| Recommended items | Product cards and carousel arrows | Visible near the bottom of the page; carousel behavior was not exercised. |
| Subscription and footer | Required email textbox and submit button; copyright text | Clicking submit empty kept the page at `/` and the email field was invalid with the browser message `Please fill out this field.` A successful subscription was not submitted. |

## Test scenarios

### 1. Home page and navigation

#### 1.1. homepage-renders-main-sections — P1

**File:** `tests/homepage-renders-main-sections.spec.ts`

**Precondition:** Open the public home page without authentication.

**Steps and expected results:**

1. Open `/`.
   - Expect the title `Automation Exercise`.
   - Expect the main `AutomationExercise` heading and secondary practice-site heading.
2. Inspect the home page sections.
   - Expect Category, Brands, Features Items, and Subscription to be visible.
   - Expect the featured product list to contain products and the Blue Top card to expose a View Product link.

#### 1.2. open-blue-top-from-featured-items — P1

**File:** `tests/open-blue-top-from-featured-items.spec.ts`

**Precondition:** The home page is loaded.

**Steps and expected results:**

1. Activate View Product for Blue Top.
   - Expect URL `/product_details/1`.
   - Expect the `Blue Top` product heading.

#### 1.3. navigate-to-products-from-header — P2

**File:** `tests/navigate-to-products-from-header.spec.ts`

**Precondition:** The home page is loaded.

**Steps and expected results:**

1. Activate Products from the header.
   - Expect URL `/products` and heading `All Products`.

#### 1.4. navigate-to-empty-cart-from-header — P2

**File:** `tests/navigate-to-empty-cart-from-header.spec.ts`

**Precondition:** The home page is loaded in a fresh browser context with an empty cart.

**Steps and expected results:**

1. Activate Cart from the header.
   - Expect URL `/view_cart` and the visible message `Cart is empty! Click here to buy products.`

### 2. Home page controls

#### 2.1. validate-required-subscription-email — P2

**File:** `tests/validate-required-subscription-email.spec.ts`

**Precondition:** The home page is loaded with an empty subscription email field.

**Steps and expected results:**

1. Attempt to submit the empty subscription form.
   - Expect the required email field to block submission and remain invalid.

**Evidence note:** Empty-submit validation was observed: the browser stayed on `/` and marked the field invalid. Do not submit a successful subscription because it may alter shared site data.

#### 2.2. add-featured-product-to-cart — P2, stateful

**File:** `tests/add-featured-product-to-cart.spec.ts`

**Precondition:** The home page is loaded in a fresh browser context.

**Steps and expected results:**

1. Activate Add to cart for Blue Top.
   - Expect heading `Added!` and message `Your product has been added to cart.`
2. Open View Cart.
   - Expect Blue Top in the cart with quantity 1 and Rs. 500 total.

**Evidence note:** This interaction was exercised in an isolated CLI session. The automated test must use its own browser context; closing the test context discards its session cart.

## Data, side effects, and deferred coverage

- No account, order, or subscription state was changed during reconnaissance. A temporary cart item was added and the browser session was closed.
- Blue Top product navigation, cart feedback, the cart row, and empty subscription validation were observed live. Category expansion, brand navigation, carousel behavior, and successful subscription outcome remain unverified.
- Avoid the successful subscription scenario unless a disposable address and cleanup policy are available.
- Use fresh browser contexts for any cart test so it cannot inherit the previous practice-site order session.
