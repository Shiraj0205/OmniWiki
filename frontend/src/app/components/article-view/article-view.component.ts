import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { marked } from 'marked';
import { ArticleService } from '../../services/article.service';
import { AuthService } from '../../services/auth.service';
import { Article } from '../../models/article.model';

@Component({
  selector: 'app-article-view',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './article-view.component.html',
  styleUrls: ['./article-view.component.css']
})
export class ArticleViewComponent implements OnInit {
  article: Article | null = null;
  renderedContent: SafeHtml = '';
  loading = true;
  error = '';
  canEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private articleService: ArticleService,
    private authService: AuthService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadArticle(id);
    }
  }

  loadArticle(id: string): void {
    this.articleService.getArticleById(id).subscribe({
      next: (article) => {
        this.article = article;
        this.renderedContent = this.sanitizer.bypassSecurityTrustHtml(
          marked(article.content) as string
        );
        const currentUser = this.authService.getCurrentUser();
        this.canEdit = currentUser?.username === article.author;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Article not found';
        this.loading = false;
      }
    });
  }

  deleteArticle(): void {
    if (!this.article || !confirm('Are you sure you want to delete this article?')) {
      return;
    }

    this.articleService.deleteArticle(this.article.id).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        alert('Failed to delete article');
      }
    });
  }
}
