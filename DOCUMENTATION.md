# Yad2 Project Documentation

## Overview
This project is a modern web application that replicates core functionality of the Yad2 platform - a popular Israeli classifieds website. Built with Angular 17 and Express.js, it implements a full-featured classifieds system with user authentication, ad management, and search capabilities.

## Technical Stack
- **Frontend**: Angular 17.3.4
- **Backend**: Express.js with TypeScript
- **Server-Side Rendering**: Enabled using Angular's CommonEngine
- **Development Ports**: 
  - Frontend Development: 4200
  - Backend Server: 4000

## Architecture

### Frontend Architecture

#### Core Modules
The application follows a modular Angular architecture with the following structure:

```
src/app/
├── components/    # Reusable UI components
├── pages/        # Main route components
├── services/     # Business logic and data services
├── guards/       # Route protection
└── models/       # Data interfaces/types
```

#### Key Components
1. **Header Components**
   - `HeaderComponent`: Main navigation header
   - `PersonalHeaderComponent`: User-specific header for authenticated users

2. **Search Components**
   - `SearchBarComponent`: Main search interface
   - `SearchResultsComponent`: Displays search results

3. **Ad Management**
   - `CreateAddComponent`: Ad creation interface
   - `CreateNewAddComponent`: New ad creation flow
   - `ChooseAdTypeComponent`: Ad type selection
   - `AdPageComponent`: Individual ad view

4. **User Management**
   - `LoginPageComponent`: User authentication
   - `PersonalPageComponent`: User dashboard

### Routing Structure
The application implements the following route hierarchy:
- `/search-results` (default route)
- `/login-page`
- `/personal-page` (protected by auth guard)
  - Nested: Message center
- `/choose-ad`
- `/create-ad`
- `/create-new-add`
- `/ad-page`

### Security
- Route protection using `authGuard`
- Protected routes for authenticated users
- Personal area access control

### Backend Architecture
The Express.js backend implements:
- Server-Side Rendering (SSR) for improved performance
- Static file serving with caching
- RESTful API endpoints
- Angular Universal integration

## Development Guidelines

### Running the Application
1. Development server: `ng serve`
2. Production build: `ng build`
3. Running tests: `ng test`

### Adding New Features
- Components: `ng generate component component-name`
- Services: `ng generate service service-name`
- Guards: `ng generate guard guard-name`

## Best Practices
1. **Component Organization**
   - Keep components small and focused
   - Use smart/dumb component pattern
   - Implement proper component lifecycle management

2. **State Management**
   - Use services for shared state
   - Implement proper data flow patterns
   - Handle subscriptions properly

3. **Security**
   - Implement proper authentication flows
   - Use route guards for protected routes
   - Validate all user inputs

4. **Performance**
   - Leverage SSR for initial page loads
   - Implement proper caching strategies
   - Use lazy loading for routes

## Future Considerations
- Implement state management solution if complexity grows
- Add e2e testing suite
- Enhance SSR capabilities
- Implement progressive web app features
