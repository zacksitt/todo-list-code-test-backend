<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

# Task Management System - Backend

A NestJS backend API for managing tasks with MongoDB integration.

## 📚 API Documentation

**🔗 [Swagger API Documentation](http://localhost:3000/api)**

The API documentation is automatically generated and available when the server is running. It provides:
- Interactive API testing interface
- Request/response schemas
- Authentication examples
- All available endpoints with detailed descriptions

**Note:** Make sure the server is running (`npm run start:dev`) to access the documentation.

## User Stories

### 1. Task Creation
**As a user, I want to create a new task so that I can track my work items.**
- **Acceptance Criteria:**
  - User can create a task with a title
  - Task is saved to the database
  - Task has a unique ID
  - Task has creation timestamp
  - Task is marked as incomplete by default

### 2. Task Listing
**As a user, I want to view all my tasks so that I can see what needs to be done.**
- **Acceptance Criteria:**
  - User can retrieve all tasks
  - Tasks are returned in a list format
  - Each task shows title, completion status, and timestamps

### 3. Task Details
**As a user, I want to view a specific task so that I can see its details.**
- **Acceptance Criteria:**
  - User can retrieve a single task by ID
  - Task details include title, completion status, and timestamps
  - Returns 404 if task doesn't exist

### 4. Task Update
**As a user, I want to update a task so that I can modify its content or mark it as complete.**
- **Acceptance Criteria:**
  - User can mark task as complete/incomplete
  - Task timestamps are updated
  - Returns updated task data

### 5. Task Deletion
**As a user, I want to delete a task so that I can remove completed or unnecessary items.**
- **Acceptance Criteria:**
  - User can delete a task by ID
  - Task is permanently removed from database
  - Returns confirmation of deletion

## API Endpoints

> **📖 [View Full API Documentation](http://localhost:3000/api)** - Interactive Swagger UI with testing interface

### Authentication Endpoints
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Task Endpoints (Require Authentication)
- `POST /tasks` - Create a new task
- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get a specific task
- `PATCH /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

**Note:** All task endpoints require a valid JWT token in the Authorization header: `Bearer <token>`

### Authentication in Swagger UI

1. **Login first**: Use the `/auth/login` endpoint with seeded credentials
2. **Copy the JWT token** from the response
3. **Click "Authorize"** (🔒 button) in Swagger UI
4. **Enter**: `Bearer YOUR_TOKEN_HERE`
5. **Click "Authorize"** and "Close"
6. **Now you can access all protected endpoints**

### Test Credentials
- `john@example.com` / `password123`
- `jane@example.com` / `password123`
- `admin@example.com` / `admin123`

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running on localhost:27017)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
# Copy the example environment file
cp env.example .env

# Edit .env file with your database configuration
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/task-management

# For MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

3. Start MongoDB (if not already running):
```bash
# On macOS with Homebrew
brew services start mongodb-community

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

4. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

5. Access the API documentation:
   - **Swagger UI**: [http://localhost:3000/api](http://localhost:3000/api)
   - Interactive testing interface with authentication support

### Testing

Run unit tests:
```bash
npm run test
```

Run e2e tests:
```bash
npm run test:e2e
```

### Database Seeding

Seed all data (users and tasks):
```bash
npm run seed:all
```

Seed users only:
```bash
npm run seed:users
```

Seed tasks only:
```bash
npm run seed:tasks
```

Clear all data:
```bash
npm run seed:clear
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Collection
```javascript
{
  _id: ObjectId,
  title: String (required),
  completed: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/task-management
MONGODB_USERNAME=your_username
MONGODB_PASSWORD=your_password
MONGODB_DATABASE=task-management

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### Environment Variables Explained:
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)
- `MONGODB_URI` - MongoDB connection string
- `MONGODB_USERNAME` - MongoDB username (optional for local)
- `MONGODB_PASSWORD` - MongoDB password (optional for local)
- `MONGODB_DATABASE` - Database name (default: task-management)
- `JWT_SECRET` - Secret key for JWT token signing (change in production)
