import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { GoogleMapsModule } from '@angular/google-maps';

// Modules
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';
import { AdCreationModule } from './features/ad-creation/ad-creation.module';

// Components
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { SearchResultsComponent } from './pages/search-results/search-results.component';
import { AdComponent } from './components/ad/ad.component';
import { ResultsDisplayComponent } from './components/results-display/results-display.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { SubscribePageComponent } from './pages/subscribe-page/subscribe-page.component';
import { PersonalPageComponent } from './pages/personal-page/personal-page.component';
import { PersonalHeaderComponent } from './components/personal-header/personal-header.component';
import { ChooseAdTypeComponent } from './pages/choose-ad-type/choose-ad-type.component';
import { AdPageComponent } from './pages/ad-page/ad-page.component';
import { FooterComponent } from './components/footer/footer.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    SearchBarComponent,
    SearchResultsComponent,
    AdComponent,
    ResultsDisplayComponent,
    LoginPageComponent,
    SubscribePageComponent,
    PersonalPageComponent,
    PersonalHeaderComponent,
    ChooseAdTypeComponent,
    AdPageComponent,
    FooterComponent,
    PageNotFoundComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    SharedModule,
    AdCreationModule,
    GoogleMapsModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
