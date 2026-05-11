# ByteHint Debug Challenge

This repo contains two debugging scenarios pulled from patterns we've seen in real production codebases. Each scenario has multiple connected files and a bug report describing the symptoms.

Your job is not just to find bugs in isolation. It's to read the bug report, trace the symptoms back to root causes across multiple files, fix them, and explain each fix.

---

## How to Submit

In your Google Doc, for each scenario:

1. List every bug you found. Reference the file name and line.
2. For each bug: explain what's broken, why it causes the reported symptom, and how you'd fix it.
3. Include corrected code blocks.
4. If two bugs interact with each other (fixing one affects another), call that out.

---

## Scenario A: "The Broken Checkout"

**Bug report from QA:**

> "Three issues with the order flow:
>
> 1. A user placed an order for 3 units of a product that only had 2 left in stock. The order went through and inventory went to -1. This has happened at least twice when the store was busy.
>
> 2. A customer's order total showed ₹999.97 on the confirmation page, but the amount charged to their account was ₹1,000.00. They complained and we had to manually reconcile.
>
> 3. One of our test accounts (a regular user, not admin) was able to hit the admin-only route to view all orders. We're not sure how."

**Files:** `scenario-a/auth.js`, `scenario-a/orders.js`, `scenario-a/orderService.js`

---

## Scenario B: "The Dashboard That Slows Down"

**Bug report from QA:**

> "The analytics dashboard has three problems:
>
> 1. After leaving the dashboard open for ~10 minutes, the browser tab becomes extremely slow and eventually crashes. Memory usage in DevTools climbs continuously.
>
> 2. When you click 'Refresh' while data is already loading, the numbers sometimes flash to older data before showing the correct data. It's inconsistent.
>
> 3. When you navigate away from the dashboard to another page and come back, the console shows a warning: 'Can't perform a React state update on an unmounted component.' Sometimes the data doesn't load at all on return."

**Files:** `scenario-b/usePolling.js`, `scenario-b/Dashboard.jsx`, `scenario-b/analyticsApi.js`
