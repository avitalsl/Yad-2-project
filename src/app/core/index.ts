/**
 * Core module barrel file
 * This file exports all public-facing elements from the core module
 */

// Export the module itself
export * from './core.module';

// Note: We're not exporting individual services and guards here to avoid circular dependencies
// Instead, import them directly from their respective files when needed
