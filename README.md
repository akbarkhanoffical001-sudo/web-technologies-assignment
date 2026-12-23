# Contacts Dashboard

A single-page admin dashboard for managing contacts: add, view, edit, delete and search.

**Technologies:** React, Vite, JavaScript, Tailwind CSS, Supabase, Lucide React.

## 1. Install
Install Node.js 20 or newer, open a terminal in this folder and run:

    npm install

## 2. Create the Supabase project and table
1. Sign in at https://supabase.com and select **New project**.
2. Open **SQL Editor** and create a new query.
3. Paste all of `supabase/setup.sql` and select **Run**. This creates the `contacts` table, the policies and 8 sample contacts.

**Security:** the policies allow anonymous create, read, update and delete for demonstration only. Do not store real personal data. Production apps need authenticated access.

## 3. Environment variables
    cp .env.example .env        (Windows: copy .env.example .env)

In `.env`, set the Project URL and the anon (or publishable) key from your project's API settings.
Never use the service_role or secret key.

## 4. Run
    npm run dev

Open the address shown (usually http://localhost:5173). Restart after editing `.env`.
`npm run build` creates a production build.

## 5. Test CRUD
Check each result in the Supabase **Table Editor** too.
1. **Read:** the sample cards appear.
2. **Create:** select Add Contact, submit empty to see validation, then save a valid contact.
3. **Update:** select the pencil, change the location, save and refresh the page.
4. **Delete:** select the bin, cancel once, then confirm.
5. **Search:** try a name, email, phone and location, then nonsense text.
6. **Profile:** select View Profile and close it.
7. **Responsive:** narrow the browser and open the menu.

## How it works (for your demonstration)
- `App.jsx` holds the sidebar open/closed state.
- `pages/Contacts.jsx` holds the data and all four Supabase queries. `useEffect` loads contacts on first render.
- Data and functions are passed to components through props.
- After each change the list is fetched again, so the screen matches the database.
- Search filters the loaded array with `filter()`.
- Only Contacts is a working page; other sidebar items show a short notice.
