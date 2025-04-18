import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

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
import { PersonalHeaderComponent } from './components/personal-header/personal-header.component';
import { ChooseAdTypeComponent } from './pages/choose-ad-type/choose-ad-type.component';
import { DropdownComponent } from './components/dropdown/dropdown.component';
import { CreateAddStep3Component } from './components/create-add-step3/create-add-step3.component';
import { DeviderComponent } from './components/devider/devider.component';
import { CreateNewAddComponent } from './pages/create-new-add/create-new-add.component';
import { CreateAddStep1Component } from './components/create-add-step1/create-add-step1.component';
import { CreateAddStep2Component } from './components/create-add-step2/create-add-step2.component';
import { CreateAddStep4Component } from './components/create-add-step4/create-add-step4.component';
import { CreateAddStep5Component } from './components/create-add-step5/create-add-step5.component';
import { CreateAddStep6Component } from './components/create-add-step6/create-add-step6.component';
import { CreateAddStep7Component } from './components/create-add-step7/create-add-step7.component';
import { AdPageComponent } from './pages/ad-page/ad-page.component';
import { ButtonComponent } from './components/button/button.component';
import { SmallAdComponent } from './components/small-ad/small-ad.component';
import { FooterComponent } from './components/footer/footer.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { ModalComponent } from './components/modal/modal.component';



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
    PersonalHeaderComponent,
    ChooseAdTypeComponent,
    DropdownComponent,
    CreateAddStep3Component,
    DeviderComponent,
    CreateNewAddComponent,
    CreateAddStep1Component,
    CreateAddStep2Component,
    CreateAddStep4Component,
    CreateAddStep5Component,
    CreateAddStep6Component,
    CreateAddStep7Component,
    AdPageComponent,
    ButtonComponent,
    SmallAdComponent,
    FooterComponent,
    PageNotFoundComponent,
    ModalComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    SearchService,
    AdsService,
    DataService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
