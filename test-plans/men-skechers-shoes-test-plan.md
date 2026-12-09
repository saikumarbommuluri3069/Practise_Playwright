# Men's Skechers Shoes Test Plan

## Application Overview

Validate discovery, filtering, product detail selection, cart, and the applicable checkout journey for men's Skechers footwear on Tata CLiQ (https://www.tatacliq.com/). Start each scenario in a fresh guest session with an empty cart and wishlist, cleared site data, and no active filters. The current storefront exposes a Skechers brand listing, sorting options, category/size/price/color filters, and a Show More Products control. Product availability, stock, price, delivery coverage, and checkout prompts are dynamic; use current available test inventory and never submit a real order or payment. Confirm final outcomes against visible UI and persisted cart state rather than relying on a fixed catalog count or hard-coded SKU.

## Test Scenarios

### 1. Search, Listing, and Filters

**Seed:** `tests/seed.spec.ts`

#### 1.1. Find men's Skechers shoes with a valid search

**File:** `tests/men-skechers/search-men-skechers-shoes.spec.ts`

**Steps:**
  1. Starting from the fresh storefront, enter a valid query such as “men skechers shoes” in the product search field and submit it.
    - expect: Search results load without an error page.
    - expect: The visible results match men's Skechers footwear or clearly provide a route/filter to narrow the results to men's shoes.
  2. Open a visible matching shoe listing.
    - expect: The product detail page identifies a Skechers shoe and displays its title, price, images, and available size options.

#### 1.2. Handle invalid and empty search queries

**File:** `tests/men-skechers/search-no-results.spec.ts`

**Steps:**
  1. Starting from a fresh storefront, submit a deliberately unmatched query (for example, a unique nonsense string).
    - expect: The page displays an understandable no-results state or relevant suggestions, without showing unrelated products as exact matches.
    - expect: The page remains usable and provides a way to edit or clear the query.
  2. Clear the query, submit whitespace only, then submit a query with leading/trailing spaces and mixed capitalization for Skechers men's shoes.
    - expect: An empty/whitespace query is safely rejected or treated as an empty search without a broken page.
    - expect: The trimmed mixed-case valid query returns relevant results without duplicate or malformed query tokens.

#### 1.3. Filter the Skechers listing to men's footwear

**File:** `tests/men-skechers/brand-category-filters.spec.ts`

**Steps:**
  1. Starting fresh, open the Skechers brand listing and inspect the product count and filter sections.
    - expect: The listing shows Skechers products and available filter controls.
    - expect: The category/department filters can be opened and selected.
  2. Apply the men's department/category and a men's footwear category when those options are available.
    - expect: Displayed products are men's footwear from Skechers, not women's shoes or unrelated brands.
    - expect: Applied filters are visibly indicated and the result count/list updates consistently.
  3. Apply a compatible men's shoe size and color filter, then remove one filter.
    - expect: Remaining results match all active filter values.
    - expect: Removing one filter preserves the other selections and updates the results.

#### 1.4. Validate price range and boundary behavior

**File:** `tests/men-skechers/price-filter-boundaries.spec.ts`

**Steps:**
  1. Starting fresh on the Skechers listing, apply a valid price range that includes a visible men's Skechers shoe price.
    - expect: The selected range is represented correctly and all visible results fall within the inclusive/exclusive boundaries shown by the UI.
  2. Set a range with equal minimum and maximum values at an available product price, then try a minimum greater than the maximum if the UI permits manual entry.
    - expect: Equal boundary values behave consistently with the site's range semantics.
    - expect: An inverted range is rejected, normalized, or produces a clear empty state; it must not show products outside the requested range or crash.
  3. Clear the price filter.
    - expect: The price selection is removed and the broader men's Skechers results return.

#### 1.5. Sort men's Skechers shoe results

**File:** `tests/men-skechers/sort-listing.spec.ts`

**Steps:**
  1. Starting fresh on the men's Skechers results, select Price Low to High and compare several displayed product prices.
    - expect: Visible prices are in ascending order, with consistent currency formatting and no missing or non-numeric price values.
  2. Select Price High to Low, then New Arrivals and Discounts if these options are available.
    - expect: Prices are descending for Price High to Low.
    - expect: The other sort options update the listing according to the selected sort and the selected sort remains visibly identifiable.
  3. Refresh the listing after sorting.
    - expect: The page remains stable; the sort is either retained or reset according to application behavior, and the resulting order matches the displayed selected option.

#### 1.6. Recover from over-filtering and clear all filters

**File:** `tests/men-skechers/filter-no-results-and-reset.spec.ts`

**Steps:**
  1. Starting fresh, apply a combination of valid filters chosen to yield no matching men's Skechers products (for example, an unavailable size and a restrictive color/category combination).
    - expect: A clear no-results message is shown, with no unrelated product cards presented as matching results.
    - expect: The page does not hang or retain stale product cards as if they match.
  2. Use Clear All and wait for results to refresh.
    - expect: All selected filters are removed and the unfiltered Skechers listing is restored.
    - expect: The result count and cards agree with the cleared filter state.

### 2. Product Details and Selection

**Seed:** `tests/seed.spec.ts`

#### 2.1. Verify men's Skechers product detail information

**File:** `tests/men-skechers/product-details.spec.ts`

**Steps:**
  1. Starting fresh, open an in-stock men's Skechers shoe from the listing.
    - expect: Brand, product title, product images, current price/discount, size options, and stock state are present and mutually consistent.
    - expect: The listing selection and detail page refer to the same product.
  2. Inspect available product images and size choices, then use browser back to return to the listing.
    - expect: Images can be viewed without breaking the page and size choices are understandable.
    - expect: Back navigation returns to a usable listing without duplicating products or corrupting filters.

#### 2.2. Validate required and valid shoe size selection

**File:** `tests/men-skechers/size-selection-validation.spec.ts`

**Steps:**
  1. Starting fresh, open an in-stock men's Skechers shoe and attempt to add it to the bag without choosing a size.
    - expect: The item is not added without a required size selection.
    - expect: The user receives a clear prompt or the add-to-bag control is disabled; no incorrect size appears in the cart.
  2. Choose a listed, in-stock size and add the shoe to the bag.
    - expect: The product is added successfully with the selected size shown in the confirmation/cart.
    - expect: The product, size, and displayed price match the detail page.

#### 2.3. Handle unavailable sizes

**File:** `tests/men-skechers/unavailable-size.spec.ts`

**Steps:**
  1. Starting fresh, open a men's Skechers shoe where at least one size is unavailable, if such an item is currently listed.
    - expect: Unavailable sizes are clearly disabled or marked unavailable and cannot be accidentally selected for purchase.
  2. Attempt to select an unavailable size using the normal UI, then select an available size if one exists.
    - expect: The unavailable size cannot be added to the bag.
    - expect: A valid available size remains selectable and can proceed through the normal add-to-bag flow.

### 3. Cart and Delivery

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add a men's Skechers shoe to bag and verify cart consistency

**File:** `tests/men-skechers/cart-flow.spec.ts`

**Steps:**
  1. Starting fresh, select an available size for a men's Skechers shoe and add it to the bag once.
    - expect: A success confirmation or cart update is shown.
    - expect: The cart contains exactly one matching line item with correct product, size, quantity, and price.
  2. Open the cart and refresh the page.
    - expect: The line item remains correct after navigation/refresh according to guest-cart behavior.
    - expect: The cart subtotal agrees with item quantity and current price, with discounts/fees presented separately as applicable.
  3. Remove the item from the cart.
    - expect: The item is removed, the total recalculates, and the empty-cart state is clear.

#### 3.2. Check cart quantity limits and price updates

**File:** `tests/men-skechers/cart-quantity-and-price-edges.spec.ts`

**Steps:**
  1. Starting fresh, add one in-stock men's Skechers shoe and use cart quantity controls to increase quantity and then decrease it.
    - expect: Quantity and subtotal recalculate correctly for each supported change.
    - expect: The cart never displays zero or a negative quantity for an active line item.
  2. Try the minimum quantity boundary and, if the UI permits direct entry, a non-numeric, zero, negative, or unusually large quantity.
    - expect: Invalid quantities are blocked or safely normalized, and the cart displays a clear validation response.
    - expect: A quantity beyond available stock cannot be accepted; the cart does not show a misleading subtotal.
  3. If the product price or stock changes while the item is in the cart, revisit or refresh the cart.
    - expect: The cart communicates any price/stock update before checkout and uses the current accepted price; it does not silently charge a stale price.

#### 3.3. Validate delivery availability and pincode input edge cases

**File:** `tests/men-skechers/delivery-pincode-validation.spec.ts`

**Steps:**
  1. Starting fresh, open an in-stock men's Skechers shoe and enter a valid serviceable Indian delivery pincode.
    - expect: The pincode is accepted and a delivery estimate/availability response is shown for the selected item.
  2. Try a non-serviceable but correctly formatted pincode, a pincode with fewer/more than six digits, alphabetic characters, punctuation, and a blank value.
    - expect: A valid but unserviceable pincode produces a clear unavailability message.
    - expect: Malformed or blank values are rejected with an actionable validation message and do not produce a false serviceability success.
  3. Try a six-digit pincode with leading/trailing spaces and edit it after a successful lookup.
    - expect: Whitespace is handled consistently (trimmed or rejected clearly).
    - expect: Changing the pincode refreshes the delivery result; the previous result is not shown as current.

### 4. Wishlist, Pagination, and Resilience

**Seed:** `tests/seed.spec.ts`

#### 4.1. Handle adding men's Skechers shoes to wishlist as a guest

**File:** `tests/men-skechers/wishlist-guest.spec.ts`

**Steps:**
  1. Starting fresh, use the wishlist control on a men's Skechers shoe card or detail page.
    - expect: The item is added or the site requests sign-in according to guest wishlist behavior.
    - expect: The control state/confirmation is clear and does not add a different product.
  2. Repeat the wishlist action once and then remove the item if guest interaction permits.
    - expect: Repeated activation does not create unintended duplicate entries.
    - expect: Removal or sign-in prompting is clear and the page remains usable.

#### 4.2. Load more men's Skechers products without duplicates

**File:** `tests/men-skechers/listing-pagination.spec.ts`

**Steps:**
  1. Starting fresh on the Skechers listing, record the first visible products and activate Show More Products once.
    - expect: Additional products load or a clear loading/empty state appears.
    - expect: Previously shown products are not duplicated and the product count reflects loaded results.
  2. Activate Show More Products repeatedly until the listing reaches its current end or the control stops appearing.
    - expect: The page does not duplicate products, skip into unrelated products, or become stuck in an endless loading state.
    - expect: End-of-list state is clear and filter/sort context remains consistent.

#### 4.3. Handle refresh, navigation, and transient listing failures

**File:** `tests/men-skechers/listing-resilience.spec.ts`

**Steps:**
  1. Starting fresh, open the Skechers listing and refresh while products are loading; then navigate back and forward between listing and a product detail page.
    - expect: The page recovers without a blank or partial broken state.
    - expect: Filters, sort selection, and product cards remain internally consistent with whichever state the UI indicates.
  2. If a temporary network or product-image failure is observable in the test environment, retry or reload the listing.
    - expect: A recoverable error is communicated and the user can retry.
    - expect: One failed image/product request does not break search, filters, navigation, or cart actions.
