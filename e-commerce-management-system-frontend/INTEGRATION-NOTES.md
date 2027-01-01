# Homepage and Cart Integration Notes

The NovaStore homepage and cart UI have been added to this existing group frontend.

- `/` now uses the NovaStore homepage design.
- `/cart` now uses the NovaStore cart design.
- The existing group routes and their components have been kept.
- The existing `src/context/CartContext.tsx` remains the single shared cart state, so the group's product pages and the integrated homepage/cart can share cart items.
- Cart data is persisted in browser local storage under `shopease-cart`.
- NovaStore reusable UI, product and cart components are under `src/components` and `src/features`.
- Unsplash images are allowed in `next.config.ts`.

The sample featured product data and API mapping still need to be aligned with the actual NestJS product API response and the group's product DTOs. The current cart is browser-side state; it is not yet a persisted backend cart API integration.
