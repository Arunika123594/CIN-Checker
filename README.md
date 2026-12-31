# CIN & LLPIN Checker

A dependency-free web tool that validates the format of Indian Corporate Identity Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN), and decodes their visible sections.

## Project structure

- `frontend/` - responsive browser interface
- `backend/` - dependency-free Node API and static-file server
- `backend/tests/` - parser tests

## Run locally

```sh
npm install
npm start
```

Open `http://localhost:3000`.

## Test

```sh
npm test
```

## Deployment

The Node server can be deployed to a platform that supports Node 18+:

```sh
npm start
```

For static-only deployment, publish the contents of `frontend/`. In that mode, validation runs entirely in the browser.

## Important scope

This tool performs local format and structure validation. It does not query MCA or confirm that an identifier belongs to a currently existing company or LLP.
