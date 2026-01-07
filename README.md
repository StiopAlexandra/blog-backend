# Blog Backend API

This project represents the backend API for the blog platform.
It provides all data and business logic used by the Admin panel,
the SSR frontend and the CSR frontend.

## Responsibilities

- Manage blog posts
- Manage comments
- Handle admin actions
- Serve data via REST API

## Tech Stack

- Node.js
- Express
- Prisma
- PostgreSQL

#### Node >= v20.0.0 is required

## Project setup

### Clone the repository

```bash
$ git clone https://github.com/StiopAlexandra/blog-backend.git
$ cd blog-backend
```

### Install dependencies

```bash
$ npm install
```

### Configure environment variables

Duplicate the example environment file and rename it to .env.

```bash
$ cp .env.example .env
```

Open .env and modify the environment variables (if needed).

### Set up the database

Run the migrations to create the database tables based on your schema:

```bash
$ npm run prisma:migrate
```

### Run the project

```bash
$ npm run dev
```

## File Storage (AWS S3)

This project uses **AWS S3** for storing uploaded images.

#### Notes:

- Uploaded images are publicly accessible via direct URLs

- This setup is intended for development and demonstration purposes

- In a production environment, the bucket should be private and accessed via signed URLs

## Create an Author (Admin) account

Before using the Admin panel, you need at least one **Author** account.
This account is used to authenticate and manage blog posts.

The project provides an interactive CLI script for creating authors.

### Run the script

```bash
$ npx ts-node scripts/create-author.ts
```

## API Endpoints (Overview)

The API exposes the following main endpoint groups:

## Public Endpoints

These endpoints are accessible without authentication
and are used by the SSR and CSR frontends.

### Posts

- `GET /api/public/posts` – get paginated public posts
- `GET /api/public/posts/search?q=` – search public posts
- `GET /api/public/posts/:slug` – get post by slug

### Comments

- `GET /api/public/posts/:postId/comments` – get public comments for a post
- `POST /api/public/posts/:postId/comments` – create a public comment

## Protected Endpoints

These endpoints require authentication and are used
by the Admin panel.

### Authentication

- `POST /api/auth/login` – authenticate author
- `POST /api/auth/logout` – logout current author
- `GET /api/auth/me` – get current authenticated author

### Posts

- `GET /api/posts` – get paginated posts
- `GET /api/posts/search?q=` – search posts
- `GET /api/posts/:id` – get post by ID
- `GET /api/posts/:postId/comments` – get comments for a post
- `POST /api/posts` – create post
- `PUT /api/posts/:id` – update post
- `DELETE /api/posts/:id` – delete post

### Comments

- `POST /api/comments/:commentId/reply` – reply to comment
- `DELETE /api/comments/:id` – delete comment

### Files (AWS S3)

- `POST /api/files/upload-intent` – create upload intent
- `POST /api/files/:id/complete` – complete upload
- `POST /api/files/:id/fail` – fail upload
