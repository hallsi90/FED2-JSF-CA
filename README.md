# JavaScript Frameworks Course Assignment - Online Shop

Veya is a responsive online shop built for the Noroff JavaScript Frameworks Course Assignment. It uses the **Noroff Online Shop API** to display products and includes a shopping cart, simulated checkout and a contact form with local validation.

![Veya online shop](./docs/images/products-preview.png)

## Live site

[Veya online shop](https://hallsi90-fed2-jsf-ca-veya-online-shop.netlify.app/)

## Repository

[GitHub Repository](https://github.com/hallsi90/FED2-JSF-CA)

## Planning

[Kanban board](https://github.com/users/hallsi90/projects/10)

---

## Description

This project was built for the Noroff JavaScript Frameworks Course Assignment. The goal was to build a fully functional, responsive online shop using React or Next.js with TypeScript, demonstrating the ability to integrate APIs, manage state, apply software architecture principles, and justify framework choices in a real-world digital solution.

---

## Built with

- **React and TypeScript** for reusable UI components and explicit types for products, component props and cart state.
- **Vite and Tailwind CSS** for the development server, production build and responsive styling.
- **React Router** for catalogue, product, cart, checkout and contact routes.
- **Zustand** for shared cart state and browser storage.
- **React Hook Form and Zod** for contact form state and validation.
- **Vitest and React Testing Library** for automated checks and **ESLint** for linting.

---

## Features

- Browse products, search by title and sort by selling price.
- View product images, ratings, tags and customer reviews where available.
- Add or remove products, edit quantities and see the updated cart count and total price. The cart is saved in the current browser.
- Complete a simulated checkout to see a confirmation and clear the cart. If saving the empty cart fails, the app keeps the items and shows a retry message.
- Validate the contact form and see feedback for each invalid field.
- See feedback for loading, unavailable products, searches without matches and failed catalogue requests. The catalogue offers a retry when a request fails.

---

## Screenshots

### Single product page

![Single product page](./docs/images/product-preview.png)

### Shopping cart

![Shopping cart](./docs/images/cart-preview.png)

### Contact form

![Contact form](./docs/images/contact-preview.png)

---

## Getting started

Use Node.js 22.19.0 and npm.

```bash
git clone https://github.com/hallsi90/FED2-JSF-CA.git
cd FED2-JSF-CA
npm ci
npm run dev
```

Open the local URL printed by Vite.

| Command           | Purpose                                                           |
| ----------------- | ----------------------------------------------------------------- |
| `npm run dev`     | Start the development server.                                     |
| `npm run lint`    | Run ESLint.                                                       |
| `npm test`        | Run the Vitest suite once.                                        |
| `npm run build`   | Run the TypeScript checks and build the site into `dist/`.        |
| `npm run preview` | Serve the production build locally after running `npm run build`. |

---

## Project structure

| Path                             | Responsibility                                                     |
| -------------------------------- | ------------------------------------------------------------------ |
| `src/pages/`                     | Route-level views, including the catalogue, cart and contact page. |
| `src/components/`                | Shared layout, product, cart and feedback components.              |
| `src/services/` and `src/hooks/` | Product requests and their loading and error states.               |
| `src/stores/` and `src/schemas/` | Cart and notification state, plus validation schemas.              |
| `src/types/` and `src/utils/`    | Shared TypeScript types, price formatting and cart calculations.   |
| `public/`                        | Favicon and Netlify routing configuration.                         |
| `docs/images/`                   | Screenshots used in this README.                                   |

---

## Product data

The catalogue uses `GET /online-shop` with pagination. Each product detail page uses `GET /online-shop/<id>`. Product data and image URLs come from the [Noroff v2 Online Shop API](https://docs.noroff.dev/docs/v2/basic/online-shop).

---

## Deployment

Netlify serves the Vite build from `dist/`. The fallback in `public/_redirects` lets visitors open or refresh a direct route, such as a product page.

---

## Accessibility and testing

The interface uses labelled fields and controls, visible keyboard focus, alternative text for product images, and status and alert messages for dynamic feedback.

- **Automated testing.** Tests cover product image alternative text, contact form validation, cart quantities and totals, checkout recovery after a storage error, and product pagination. An integration test follows the shopping flow from search to checkout.
- **Manual testing.** I checked responsive layouts, keyboard navigation, direct links to product pages, and recovery from simulated storage and API failures. I used VoiceOver to verify that the add-to-cart notification and cart count were announced.
- **WAVE.** I checked the deployed catalogue, product detail, cart, checkout confirmation and contact pages. WAVE reported no errors or contrast errors and flagged repeated alternative text and possible headings for review.
- **HTML validation.** I checked `index.html` with the Nu HTML Checker. After I added a fallback page title, the checker reported no errors or warnings.
- **CSS validation.** The W3C CSS Validator reported no errors in the uploaded `src/index.css` file. The check skipped imported stylesheets, including Tailwind CSS.
- **Lighthouse.** I ran mobile and desktop checks on the deployed catalogue, product detail, cart, checkout and contact routes using PageSpeed Insights. All runs scored 100 for Accessibility and Best Practices.

---

## Limitations

- Checkout simulates an order confirmation and clears the browser's cart. Payments and order processing are outside the scope of the project.
- The contact form validates input in the browser and simulates submission. The form displays feedback locally and sends no messages.
- Prices are displayed in NOK as a project convention. The API does not provide a currency field.

---

## Credits

Developed by Ingelinn Hallseth as part of JavaScript Frameworks Course Assignment.

---

## Contact

**Ingelinn Hallseth:**
ingelinn@hotmail.com

---

## Acknowledgements

- Noroff for the course material, assignment brief and Online Shop API.
- The project’s [AI usage log](./AI_LOG.md) records the AI assistance used during development.
