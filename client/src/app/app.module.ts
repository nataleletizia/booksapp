import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AuthGuard, authHttpInterceptorFn, provideAuth0 } from '@auth0/auth0-angular';

import { auth0 } from './auth.config';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { BookListComponent } from './book-list/book-list.component';
import { BookEditComponent } from './book-edit/book-edit.component';
import { BookViewComponent } from './book-view/book-view.component';

const appRoutes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'books',
    component: BookListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'books/:id',
    component: BookViewComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'book-list',
    component: BookListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'book-add',
    component: BookEditComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'book-edit/:id',
    component: BookEditComponent,
    canActivate: [AuthGuard]
  }
];

@NgModule({
  declarations: [AppComponent, HomeComponent, BookListComponent, BookEditComponent, BookViewComponent],
  imports: [
    BrowserModule, FormsModule, RouterModule.forRoot(appRoutes),
    MatButtonModule, MatCardModule, MatInputModule, MatListModule,
    MatToolbarModule, MatDatepickerModule, MatNativeDateModule
  ],
  providers: [
    provideAuth0({
      domain: auth0.domain,
      clientId: auth0.clientId,
      authorizationParams: { redirect_uri: window.location.origin, audience: auth0.audience },
      httpInterceptor: { allowedList: ['http://localhost:8080/*'] }
    }),
    provideHttpClient(withInterceptors([authHttpInterceptorFn]))
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
