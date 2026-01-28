# OmniWiki

A simple Wikipedia-like website built with Angular and Node.js.

## Features

- **View Articles**: Browse and read wiki articles
- **Search**: Find articles quickly with search functionality
- **Create & Edit**: Authenticated users can create and edit articles
- **User Authentication**: Register and login with JWT-based authentication
- **Markdown Support**: Write articles using Markdown formatting
- **Wikipedia-like UI**: Clean and familiar interface

## Tech Stack

### Backend
- Node.js with Express
- TypeScript
- JWT for authentication
- bcrypt for password hashing
- In-memory data storage
- Marked for Markdown parsing

### Frontend
- Angular 17 (standalone components)
- TypeScript
- RxJS for reactive programming
- Marked for Markdown rendering
- Wikipedia-inspired styling

## Project Structure

```
OmniWiki/
├── backend/
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.ts
│   │   ├── models/
│   │   │   ├── article.ts
│   │   │   └── user.ts
│   │   ├── routes/
│   │   │   ├── articles.ts
│   │   │   └── auth.ts
│   │   ├── storage/
│   │   │   └── memory-store.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   └── app/
    │       ├── components/
    │       ├── guards/
    │       ├── interceptors/
    │       ├── models/
    │       └── services/
    ├── package.json
    └── angular.json
```

## Getting Started

### Prerequisites
- Node.js (v20.10.0 or higher)
- npm (v9.8.1 or higher)

### Installation

1. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The server will run on `http://localhost:3000`

2. **Start the Frontend Development Server** (in a new terminal)
   ```bash
   cd frontend
   ng serve
   ```
   The application will be available at `http://localhost:4200`

### Building for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
ng build
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Articles
- `GET /api/articles` - Get all articles
- `GET /api/articles/:id` - Get article by ID
- `POST /api/articles` - Create new article (protected)
- `PUT /api/articles/:id` - Update article (protected)
- `DELETE /api/articles/:id` - Delete article (protected)
- `GET /api/articles/search?q=query` - Search articles

## Sample Data

The application comes with 3 sample articles:
1. Welcome to OmniWiki
2. Markdown Guide
3. Angular Framework

These are created automatically when the backend server starts.

## Features Details

### Authentication
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes on both frontend and backend
- Users can only edit/delete their own articles

### Markdown Support
All articles support full Markdown formatting:
- Headings
- Bold and italic text
- Lists (ordered and unordered)
- Links
- Code blocks
- Blockquotes

### Search
- Full-text search across article titles and content
- Real-time search results

## Notes

- Data is stored in memory and will be lost when the server restarts
- JWT secret is hardcoded (change in production)
- CORS is enabled for `http://localhost:4200`

## License

MIT
