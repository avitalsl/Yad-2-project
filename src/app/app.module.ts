import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { ReactiveFormsModule } from '@angular/forms';

import { SearchService } from './services/search.service';
import { AdsService } from './services/ads.service';
import { DataService } from './services/data.service';

import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { SearchResultsComponent } from './pages/search-results/search-results.component';
import { AdComponent } from './components/ad/ad.component';
import { ResultsDisplayComponent } from './components/results-display/results-display.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { PersonalPageComponent } from './pages/personal-page/personal-page.component';
import { CreateAddComponent } from './pages/create-add/create-add.component';
import { PersonalHeaderComponent } from './components/personal-header/personal-header.component';
import { ChooseAdTypeComponent } from './pages/choose-ad-type/choose-ad-type.component';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    SearchBarComponent,
    SearchResultsComponent,
    AdComponent,
    ResultsDisplayComponent,
    LoginPageComponent,
    PersonalPageComponent,
    CreateAddComponent,
    PersonalHeaderComponent,
    ChooseAdTypeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [
    SearchService,
    AdsService,
    DataService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
