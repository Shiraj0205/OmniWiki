import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { store } from '../storage/memory-store';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all articles
router.get('/', (req: AuthRequest, res: Response): void => {
  const articles = store.getAllArticles();
  res.json(articles);
});

// Search articles
router.get('/search', (req: AuthRequest, res: Response): void => {
  const query = req.query.q as string;

  if (!query) {
    res.status(400).json({ error: 'Search query is required' });
    return;
  }

  const results = store.searchArticles(query);
  res.json(results);
});

// Get article by ID
router.get('/:id', (req: AuthRequest, res: Response): void => {
  const article = store.getArticleById(req.params.id);

  if (!article) {
    res.status(404).json({ error: 'Article not found' });
    return;
  }

  res.json(article);
});

// Create new article (protected)
router.post('/', authenticateToken, (req: AuthRequest, res: Response): void => {
  const { title, content } = req.body;

  if (!title || !content) {
    res.status(400).json({ error: 'Title and content are required' });
    return;
  }

  const article = {
    id: uuidv4(),
    title,
    content,
    author: req.username!,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  store.createArticle(article);
  res.status(201).json(article);
});

// Update article (protected)
router.put('/:id', authenticateToken, (req: AuthRequest, res: Response): void => {
  const { title, content } = req.body;

  if (!title || !content) {
    res.status(400).json({ error: 'Title and content are required' });
    return;
  }

  const article = store.getArticleById(req.params.id);

  if (!article) {
    res.status(404).json({ error: 'Article not found' });
    return;
  }

  // Check if user is the author
  if (article.author !== req.username) {
    res.status(403).json({ error: 'You can only edit your own articles' });
    return;
  }

  const updatedArticle = store.updateArticle(req.params.id, { title, content });
  res.json(updatedArticle);
});

// Delete article (protected)
router.delete('/:id', authenticateToken, (req: AuthRequest, res: Response): void => {
  const article = store.getArticleById(req.params.id);

  if (!article) {
    res.status(404).json({ error: 'Article not found' });
    return;
  }

  // Check if user is the author
  if (article.author !== req.username) {
    res.status(403).json({ error: 'You can only delete your own articles' });
    return;
  }

  store.deleteArticle(req.params.id);
  res.status(204).send();
});

export default router;
