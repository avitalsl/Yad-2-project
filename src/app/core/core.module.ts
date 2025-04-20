import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

// Services
import { SearchService } from './services/search.service';
import { AdsService } from './services/ads.service';
import { DataService } from './services/data.service';
import { UserService } from './services/user.service';
import { CreateAddStepsService } from './services/create-add-steps.service';

// Guards
import { authGuard } from './guards/auth.guard';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HttpClientModule,
    RouterModule
  ],
  providers: [
    SearchService,
    AdsService,
    DataService,
    UserService,
    CreateAddStepsService
  ],
  exports: [
    HttpClientModule,
    RouterModule
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import it in the AppModule only.');
    }
  }
}
