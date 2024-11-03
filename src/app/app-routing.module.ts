import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { SearchResultsComponent } from './pages/search-results/search-results.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';

const routes: Routes = [
{ path: 'header', component: HeaderComponent},
{ path: 'search-bar', component: SearchBarComponent},
{ path: 'search-results', component: SearchResultsComponent},
{ path: 'login-page', component: LoginPageComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
