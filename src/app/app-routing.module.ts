import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { SearchResultsComponent } from './pages/search-results/search-results.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { SubscribePageComponent } from './pages/subscribe-page/subscribe-page.component';
import { PersonalPageComponent } from './pages/personal-page/personal-page.component';
import { authGuard } from './guards/auth.guard';
import { PersonalHeaderComponent } from './components/personal-header/personal-header.component';
import { ChooseAdTypeComponent } from './pages/choose-ad-type/choose-ad-type.component';
import { NoMessagesComponent } from './components/no-messages/no-messages.component';
import { AdPageComponent } from './pages/ad-page/ad-page.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { CreateNewAddComponent } from './features/ad-creation/pages/create-new-add/create-new-add.component';

const routes: Routes = [
  { path: 'header', component: HeaderComponent },
  { path: 'search-bar', component: SearchBarComponent },
  { path: 'search-results', component: SearchResultsComponent },
  { path: 'login-page', component: LoginPageComponent },
  { path: 'subscribe-page', component: SubscribePageComponent },
  {
    path: 'personal-page',
    component: PersonalPageComponent,
    canActivate: [authGuard],
    children: [{ path: '', component: NoMessagesComponent }],
  },
  { path: 'personal-header', component: PersonalHeaderComponent },
  { path: 'choose-ad', component: ChooseAdTypeComponent },
  { path: 'create-ad', component: CreateNewAddComponent, canActivate: [authGuard] },
  { path: 'ad-page', component: AdPageComponent },
  { path: 'not-found', component: PageNotFoundComponent },
  { path: '**', component: PageNotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
