# Atlas API UI Prototype

Rails 8 prototype for an `Atlas API` marketing site and interactive playground.

## What’s in the app

- Landing page at `/`
- Playground page at `/playground`
- Server-rendered Rails views with a mix of custom CSS and Tailwind utilities
- Lightweight front-end interactions in `app/assets/builds/application.js`

## Stack

- Ruby
- Rails `8.1.3`
- SQLite
- Propshaft
- Tailwind via `tailwindcss-rails`

## Routes

- `GET /` → `PagesController#landing`
- `GET /playground` → `PagesController#playground`

## Project structure

- `app/views/pages/landing.html.erb` — landing page assembly
- `app/views/shared/` — landing page sections
- `app/views/pages/playground.html.erb` — playground shell
- `app/views/playground/` — playground partials
- `app/assets/stylesheets/application.css` — primary custom styles
- `app/assets/tailwind/application.css` — Tailwind entry/theme config
- `app/assets/builds/application.js` — cursor, reveal, and playground UI behavior

## Local setup

Prerequisites:

- Ruby installed
- Bundler installed

Install dependencies:

```bash
bundle install
```

Set up the database:

```bash
bin/rails db:prepare
```

Run the app:

```bash
bin/dev
```

That starts:

- Rails server
- Tailwind watcher

If you only want the Rails server:

```bash
bin/rails server
```

## Testing

Run the controller test suite:

```bash
bundle exec rails test test/controllers/pages_controller_test.rb
```

Run all tests:

```bash
bundle exec rails test
```

## Notes

- This is currently a UI-focused prototype, not a production API product.
- The playground is a front-end demo with mocked content and client-side interactions.
- The app includes a custom cursor effect on pointer devices.

## Recent work

- Replaced the old `dashboard` route with `playground`
- Added a dedicated playground page and partials
- Built out landing sections for hero, stats, features, example, pricing, testimonials, CTA, and footer
- Added interactive playground tabs/chips and request/result switching
