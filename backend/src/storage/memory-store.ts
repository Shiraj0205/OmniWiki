import { User } from '../models/user';
import { Article } from '../models/article';

class MemoryStore {
  private users: Map<string, User> = new Map();
  private articles: Map<string, Article> = new Map();
  private usersByUsername: Map<string, User> = new Map();

  // User methods
  createUser(user: User): void {
    this.users.set(user.id, user);
    this.usersByUsername.set(user.username, user);
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  getUserByUsername(username: string): User | undefined {
    return this.usersByUsername.get(username);
  }

  // Article methods
  createArticle(article: Article): void {
    this.articles.set(article.id, article);
  }

  getArticleById(id: string): Article | undefined {
    return this.articles.get(id);
  }

  getAllArticles(): Article[] {
    return Array.from(this.articles.values());
  }

  updateArticle(id: string, updates: Partial<Article>): Article | null {
    const article = this.articles.get(id);
    if (!article) return null;

    const updatedArticle = { ...article, ...updates, updatedAt: new Date() };
    this.articles.set(id, updatedArticle);
    return updatedArticle;
  }

  deleteArticle(id: string): boolean {
    return this.articles.delete(id);
  }

  searchArticles(query: string): Article[] {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.articles.values()).filter(article =>
      article.title.toLowerCase().includes(lowerQuery) ||
      article.content.toLowerCase().includes(lowerQuery)
    );
  }
}

export const store = new MemoryStore();
