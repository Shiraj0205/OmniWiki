import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.model';

@Component({
  selector: 'app-article-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './article-edit.component.html',
  styleUrls: ['./article-edit.component.css']
})
export class ArticleEditComponent implements OnInit {
  title = '';
  content = '';
  error = '';
  isEditMode = false;
  articleId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private articleService: ArticleService
  ) {}

  ngOnInit(): void {
    this.articleId = this.route.snapshot.paramMap.get('id');

    if (this.articleId && this.articleId !== 'new') {
      this.isEditMode = true;
      this.loadArticle(this.articleId);
    }
  }

  loadArticle(id: string): void {
    this.articleService.getArticleById(id).subscribe({
      next: (article) => {
        this.title = article.title;
        this.content = article.content;
      },
      error: (err) => {
        this.error = 'Failed to load article';
      }
    });
  }

  onSubmit(): void {
    this.error = '';

    if (!this.title || !this.content) {
      this.error = 'Please provide both title and content';
      return;
    }

    const request = { title: this.title, content: this.content };

    if (this.isEditMode && this.articleId) {
      this.articleService.updateArticle(this.articleId, request).subscribe({
        next: (article) => {
          this.router.navigate(['/article', article.id]);
        },
        error: (err) => {
          this.error = err.error?.error || 'Failed to update article';
        }
      });
    } else {
      this.articleService.createArticle(request).subscribe({
        next: (article) => {
          this.router.navigate(['/article', article.id]);
        },
        error: (err) => {
          this.error = err.error?.error || 'Failed to create article';
        }
      });
    }
  }

  cancel(): void {
    if (this.isEditMode && this.articleId) {
      this.router.navigate(['/article', this.articleId]);
    } else {
      this.router.navigate(['/']);
    }
  }
}
