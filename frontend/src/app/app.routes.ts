import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ArticleViewComponent } from './components/article-view/article-view.component';
import { ArticleEditComponent } from './components/article-edit/article-edit.component';
import { SearchComponent } from './components/search/search.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'search', component: SearchComponent },
  { path: 'article/new', component: ArticleEditComponent, canActivate: [authGuard] },
  { path: 'article/:id', component: ArticleViewComponent },
  { path: 'article/:id/edit', component: ArticleEditComponent, canActivate: [authGuard] }
];
