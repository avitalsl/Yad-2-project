# Modular Structure Documentation

## Overview

The Yad-2 project has been refactored to include a modular architecture with Core and Shared modules. This document explains the purpose and structure of these modules.

## Core Module

The Core module (`/src/app/core/core.module.ts`) contains singleton services and other components that should be instantiated only once in the application lifecycle.

### Contents:

- **Services**:
  - SearchService
  - AdsService
  - DataService
  - UserService

- **Guards**:
  - authGuard

- **Imported Modules**:
  - CommonModule
  - HttpClientModule
  - RouterModule

The Core module is designed to be imported only once in the AppModule. It has a constructor that throws an error if it's imported anywhere else, ensuring that services remain singletons.

## Shared Module

The Shared module (`/src/app/shared/shared.module.ts`) contains reusable components, directives, and pipes that are used throughout the application.

### Contents:

- **Components**:
  - ButtonComponent
  - DropdownComponent
  - DeviderComponent
  - ModalComponent
  - SmallAdComponent

- **Services**:
  - DropdownService
  - FormsService

- **Imported/Exported Modules**:
  - CommonModule
  - ReactiveFormsModule
  - FormsModule

The Shared module can be imported by any feature module that needs to use these common components and services.

## Benefits of Modularization

1. **Improved Organization**: Code is now organized by functionality and responsibility
2. **Better Maintainability**: Easier to understand and maintain the codebase
3. **Reduced Duplication**: Common components and services are centralized
4. **Clear Boundaries**: Clear separation between core infrastructure and shared utilities

## Next Steps

This modular structure provides a foundation for further modularization if needed. Future feature modules (Auth, Search, Ad, etc.) can be added by importing the Shared module and any specific dependencies they require.
