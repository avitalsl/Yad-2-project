import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Components
import { ButtonComponent } from './components/button/button.component';
import { DropdownComponent } from './components/dropdown/dropdown.component';
import { DeviderComponent } from './components/devider/devider.component';
import { ModalComponent } from './components/modal/modal.component';
import { SmallAdComponent } from './components/small-ad/small-ad.component';

// Services
import { DropdownService } from './services/dropdown.service';
import { FormsService } from './services/forms.service';
import { LogoComponent } from './components/logo/logo.component';
import { IconComponent } from './components/icon/icon.component';

/**
 * SharedModule contains common components, directives, and pipes that are used
 * throughout the application. These components are purely presentational and don't
 * contain business logic specific to any feature.
 */
@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    ButtonComponent,
    DropdownComponent,
    DeviderComponent,
    ModalComponent,
    SmallAdComponent,
    LogoComponent,
    IconComponent,
  ],
  exports: [
    // Modules
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,

    // Components
    ButtonComponent,
    DropdownComponent,
    DeviderComponent,
    ModalComponent,
    SmallAdComponent,
    LogoComponent,
    IconComponent,
  ],
  providers: [DropdownService, FormsService],
})
export class SharedModule {}
