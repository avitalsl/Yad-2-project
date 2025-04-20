import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

// Components
import { ButtonComponent } from './components/button/button.component';
import { DropdownComponent } from './components/dropdown/dropdown.component';
import { DeviderComponent } from './components/devider/devider.component';
import { ModalComponent } from './components/modal/modal.component';
import { SmallAdComponent } from './components/small-ad/small-ad.component';

// Services
import { DropdownService } from './services/dropdown.service';
import { FormsService } from './services/forms.service';

/**
 * SharedModule contains common components, directives, and pipes that are used
 * throughout the application. These components are purely presentational and don't
 * contain business logic specific to any feature.
 */
@NgModule({
  declarations: [
    ButtonComponent,
    DropdownComponent,
    DeviderComponent,
    ModalComponent,
    SmallAdComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ],
  exports: [
    // Modules
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    
    // Components
    ButtonComponent,
    DropdownComponent,
    DeviderComponent,
    ModalComponent,
    SmallAdComponent
  ],
  providers: [
    DropdownService,
    FormsService
  ]
})
export class SharedModule { }
