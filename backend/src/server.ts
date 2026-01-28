import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import authRoutes from './routes/auth';
import articleRoutes from './routes/articles';
import { store } from './storage/memory-store';

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize sample articles
function initializeSampleData() {
  const sampleArticles = [
    {
      id: uuidv4(),
      title: 'Welcome to OmniWiki',
      content: `# Welcome to OmniWiki

OmniWiki is a free encyclopedia that anyone can edit. It's built with Angular and Node.js, designed to be simple and easy to use.

## Features

- **View Articles**: Browse and read wiki articles
- **Search**: Find articles quickly with our search functionality
- **Create & Edit**: Logged-in users can create and edit articles
- **Markdown Support**: Write articles using simple Markdown formatting

## Getting Started

1. Register for an account
2. Login to access editing features
3. Create your first article
4. Share knowledge with the world!

Happy editing!`,
      author: 'System',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: uuidv4(),
      title: 'Markdown Guide',
      content: `# Markdown Guide

Markdown is a lightweight markup language that you can use to format your articles.

## Basic Syntax

### Headings
\`\`\`
# H1 Heading
## H2 Heading
### H3 Heading
\`\`\`

### Emphasis
- **Bold text** using \`**bold**\`
- *Italic text* using \`*italic*\`

### Lists

Unordered list:
- Item 1
- Item 2
- Item 3

Ordered list:
1. First item
2. Second item
3. Third item

### Links and Code

Create links: [Link text](https://example.com)

Inline code: \`code here\`

Code blocks:
\`\`\`
function example() {
  console.log("Hello World");
}
\`\`\`

### Quotes

> This is a blockquote
> It can span multiple lines`,
      author: 'System',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: uuidv4(),
      title: 'Angular Framework',
      content: `# Angular

**Angular** is a TypeScript-based open-source web application framework led by the Angular Team at Google.

## Overview

Angular is a platform and framework for building single-page client applications using HTML and TypeScript. Angular is written in TypeScript and implements core and optional functionality as a set of TypeScript libraries.

## Key Features

1. **Component-Based Architecture**: Build encapsulated components that manage their own state
2. **TypeScript**: Strongly typed programming language that builds on JavaScript
3. **Reactive Programming**: Built-in support for RxJS observables
4. **Routing**: Powerful router for navigation
5. **Forms**: Template-driven and reactive forms
6. **HTTP Client**: Simplified HTTP requests

## Use Cases

Angular is particularly well-suited for:
- Enterprise applications
- Progressive Web Apps (PWAs)
- Single Page Applications (SPAs)
- Cross-platform mobile development

## Learning Resources

- Official Documentation: angular.dev
- Angular CLI for project scaffolding
- Large community and ecosystem`,
      author: 'System',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  sampleArticles.forEach(article => {
    store.createArticle(article);
  });

  console.log(`✅ Initialized ${sampleArticles.length} sample articles`);
}

// Initialize sample data
initializeSampleData();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'OmniWiki API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 OmniWiki server running on http://localhost:${PORT}`);
  console.log(`📚 API endpoints:`);
  console.log(`   POST   /api/auth/register`);
  console.log(`   POST   /api/auth/login`);
  console.log(`   GET    /api/articles`);
  console.log(`   GET    /api/articles/:id`);
  console.log(`   POST   /api/articles`);
  console.log(`   PUT    /api/articles/:id`);
  console.log(`   DELETE /api/articles/:id`);
  console.log(`   GET    /api/articles/search?q=query`);
});
