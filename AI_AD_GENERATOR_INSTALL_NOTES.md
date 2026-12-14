# AdStudio updated frontend

This is the complete frontend project, not a partial patch. It includes the existing editor, template browser, assets and app routes plus the new pricing, dashboard usage and AI Ad Generator updates.

## New monthly plans

| Plan | USD/month | AI generation rounds | Download/share actions |
|---|---:|---:|---:|
| Starter | $10 | 20 | 20 |
| Grow | $29.99 | 50 | 50 |
| Scale | $100 | 200 | 200 |

AI generation and download/share credits are independent. A generation consumes one generation credit. The AI provider creates one original image; the app displays that original plus three editable layout variations composed locally with AdStudio's editable text, icon library, offer/discount tags and overlays. Switching variations does not call the AI provider or use more credits. Every download/share action consumes one export credit.

## AI generator form order

1. Prompt / creative description.
2. Business and product details.
3. Contact details.
4. Logo and up to three reference image uploads.
5. Output size and style.

## Local configuration

Copy `.env.example` to `.env.local` and set `VITE_API_URL=http://localhost:5000/api`. Run `npm install` and `npm run dev`. Follow `../README_LOCAL_TESTING.md` for backend setup and the local-only test-plan activation route.

The frontend contains no OpenAI or PayHere secret keys. Add those only to the backend environment.
