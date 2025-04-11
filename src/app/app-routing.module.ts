import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { SearchResultsComponent } from './pages/search-results/search-results.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { PersonalPageComponent } from './pages/personal-page/personal-page.component';
import { authGuard } from './guards/auth.guard';
import { PersonalHeaderComponent } from './components/personal-header/personal-header.component';
import { ChooseAdTypeComponent } from './pages/choose-ad-type/choose-ad-type.component';
import { CreateAddComponent } from './pages/create-add/create-add.component';
import { NoMessagesComponent } from './components/no-messages/no-messages.component';
import { CreateNewAddComponent } from './pages/create-new-add/create-new-add.component';
import { AdPageComponent } from './pages/ad-page/ad-page.component';

const routes: Routes = [
{ path: 'header', component: HeaderComponent},
{ path: 'search-bar', component: SearchBarComponent},
{ path: 'search-results', component: SearchResultsComponent},
{ path: 'login-page', component: LoginPageComponent},
{ path: 'personal-page', component: PersonalPageComponent, canActivate: [authGuard],
  children: [
    {path: '', component: NoMessagesComponent}
  ],
},
{ path: 'personal-header', component: PersonalHeaderComponent},
{ path: 'choose-ad', component: ChooseAdTypeComponent},
{ path: 'create-ad', component: CreateAddComponent},
{ path : 'create-new-add', component: CreateNewAddComponent},
{ path: 'ad-page', component: AdPageComponent},
{ path: '**', redirectTo: '/search-results', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
