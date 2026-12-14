# GymPro

A MERN-stack management app for gyms with several branches. An owner registers the gym, signs in, and manages each branch's members, trainers and class schedule from a single dashboard.

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat&logo=nodedotjs&logoColor=white) [![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat)](LICENSE)

## Features

- **Branches.** Add and remove gym locations. All other data belongs to a branch.
- **Members.** Profiles, membership plans, payment history and subscription renewal.
- **Trainers.** Profiles with specializations, salary records and payment history.
- **Classes.** Schedule classes, assign trainers and mark classes as completed.
- **Dashboard and reports.** Branch totals and Chart.js charts.
- **Security.** JWT authentication, bcrypt password hashing, Helmet security headers and API rate limiting.

## Quick start

You need Node.js 16 or later and a MongoDB database, either local or on MongoDB Atlas.

```sh
git clone https://github.com/burhanaqeel/gym-management-system.git
cd gym-management-system
```

Start the API on port 5001:

```sh
cd backend
npm install
npm run dev
```

The API reads these values from `backend/.env`:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/gympro
JWT_SECRET=replace-with-a-long-random-string
JWT_EXPIRES_IN=30d
NODE_ENV=development
```

Start the React app in a second terminal:

```sh
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000), register a gym, then add your first branch.

## API

All routes except registration and login need an `Authorization: Bearer <token>` header.

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/register-my-gym/submit` | Register a gym and its owner |
| `POST` | `/api/register-my-gym/login` | Sign in and receive a JWT |
| `GET` | `/api/my-gym/details` | Current gym profile |
| `GET` `POST` | `/api/branches` | List or create branches |
| `DELETE` | `/api/branches/:branchId` | Delete a branch |
| `GET` `POST` | `/api/branches/:branchId/members` | List or add members |
| `PUT` | `/api/branches/:branchId/members/:memberId/renew` | Renew a subscription |
| `GET` `POST` | `/api/branches/:branchId/trainers` | List or add trainers |
| `GET` `POST` | `/api/branches/:branchId/trainers/:trainerId/payments` | Trainer salary payments |
| `GET` `POST` | `/api/branches/:branchId/schedule` | List or schedule classes |
| `PUT` | `/api/branches/:branchId/schedule/:classId/complete` | Mark a class as completed |

Members and trainers also support `GET`, `PUT` and `DELETE` on `/:memberId` and `/:trainerId`. Classes support `PUT` and `DELETE` on `/:classId`.

## Project structure

```text
backend/
  server.js        Express app, security middleware and route mounting
  config/          MongoDB connection
  controllers/     Request handlers for each resource
  models/          Mongoose schemas: Branch, Member, Trainer, Payment, ScheduledClass, GymRegistrationInfo
  routes/          Express routers
  middleware/      JWT auth and error handling
frontend/
  src/pages/       Dashboard, Members, Trainers, ScheduleClass, Reports, Login and Register
  src/hooks/       useAuth for session handling
  src/styles/      Page styles
```

## Built with

React 18, React Router, Chart.js, Axios, Node.js, Express, MongoDB, Mongoose and JSON Web Tokens.

## License

MIT. See [LICENSE](LICENSE).
