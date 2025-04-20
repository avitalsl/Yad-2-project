/**
 * Shared module barrel file
 * This file exports all public-facing elements from the shared module
 */

// Export the module itself
export * from './shared.module';

// Note: We're not exporting individual components and services here to avoid circular dependencies
// Instead, import them directly from their respective files when needed
