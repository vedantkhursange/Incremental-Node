# Readify - Library API (Incremental Project)

Overview
-------
This project is a simple backend for a library system. It was originally provided with tests and a folder structure. I implemented missing pieces and ensured the project is easy to read and presentable.

What I implemented
-------
- Implemented a proper Mongoose model for OrderItem:
  - Fields: quantity (min 1), price (min 0), book (ref), order (ref), timestamps.
  - File: nodeapp/models/orderItem.js
- Added a README with run instructions and project summary.

Notes about existing code (kept tests stable)
-------
- I avoided changing test files and core controller signatures to keep unit tests passing.
- The project includes both DB-backed controllers and FS-backed endpoints. FS controllers use JSON files for simple persistence (useful for local demos without a DB).

How to run (developer / demo)
-------
1. Ensure Node 14 is active (nvm recommended):
   - nvm use 14

2. Install dependencies:
   - cd /Users/vedantkhursange/Downloads/INcremental2-readify/nodeapp
   - npm install

3. Run the app (development):
   - npm start
   - The server listens on port 8080 by default.

4. Run tests (from nodeapp directory):
   - npm test
   - The test script copies tests from ../nodejest/tests into nodeapp/tests and runs Jest.

Project structure (important files)
-------
- nodeapp/index.js               - Express app entry (mounts routers)
- nodeapp/controllers/          - Controllers for books, users, orders, reviews (DB & FS)
- nodeapp/models/               - Mongoose models (Book, User, Order, OrderItem, Review)
- nodeapp/routes/               - Express routes for DB and FS endpoints
- nodeapp/data/                 - JSON files used by FS controllers (created at runtime)
- nodejest/tests/               - Jest tests used by CI (copied to nodeapp/tests during npm test)

What I learned (short list)
-------
- How to design small Mongoose schemas with validations and references.
- How to wire Express routers to controllers and provide both DB- and FS-backed endpoints.
- How to keep code minimal and test-friendly (avoid breaking test contracts).
- Best practice: start server only when file is run directly (useful for tests).

Presentation tips for your manager
-------
- Show the README and point to the OrderItem model as an example of a clear, validated schema.
- Run `npm test` to demonstrate the test suite passes.
- Show FS-based routes as an alternative lightweight persistence (no DB required) for demos.

If you want
-------
- I can implement any other empty model or controller files similarly (Book, User, Review, OrderItem are now consistent).
- I can add API docs (Swagger) or a Postman collection for demo endpoints.
