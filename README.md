# Persistent Storage with Database Integration

This project implements a REST API using Express and Sequelize to connect to a relational database with environment-specific configuration.

## Features

- REST API for user management
- Sequelize ORM integration
- Database migration for `Users` table
- Connection pooling configuration
- Environment variables via `.env`

## Setup

1. Copy `.env.example` to `.env`
2. Update the database settings in `.env`
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run migrations:
   ```bash
   npm run migrate
   ```
5. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /users`
- `GET /users/:id`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`

## Environment Variables

- `NODE_ENV`
- `PORT`
- `DB_DIALECT`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_POOL_MAX`
- `DB_POOL_MIN`
- `DB_POOL_ACQUIRE`
- `DB_POOL_IDLE`
