# Day 11 · TypeScript Student Dashboard

A standalone internship practice project that uses TypeScript in an Angular dashboard. It builds on the earlier Angular, Spring Boot, and PostgreSQL integration.

- `Student` is an interface for API data.
- `StudentStatus` is a union type.
- The app class displays a pass/fail result and handles loading and adding students.

## Run locally

Requires Node.js compatible with the Angular version in `student-frontend/package.json`, Java 21+, Maven, and PostgreSQL.

1. Start PostgreSQL and create the local `student_demo` database if needed. See `student-backend/src/main/resources/application.properties` for the connection settings. Use `DB_USER` and `DB_PASSWORD` for your credentials; do not commit credentials.
2. In one terminal, start the API:

   ```sh
   cd student-backend
   ./mvnw spring-boot:run
   ```

   The API listens on http://localhost:8084.

3. In another terminal, start Angular:

   ```sh
   cd student-frontend
   npm ci
   npm start
   ```

   Open http://localhost:4210.
