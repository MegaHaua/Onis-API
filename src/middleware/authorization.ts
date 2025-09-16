// middleware/globalAuth.ts
import { type Request, type Response, type NextFunction } from 'express'
import { ABAC } from '@sbl/authorization'
import { PolicyRepository } from '../services/authorizationPolicy'

// Helper function to create PolicyRepository with error handling
function createPolicyRepository (): PolicyRepository {
  try {
    return new PolicyRepository()
  } catch (error) {
    console.error('Failed to create PolicyRepository:', error)
    throw new Error('Authorization service initialization failed')
  }
}

// Create ABAC instance with proper database connection
const policyRepository = createPolicyRepository()
const abacInstance = new ABAC({ policyRepository })

// Route to policy mapping
const routePolicyMap: Record<string, string[]> = {
  // Define which policies apply to which routes
  '/api/users': ['can-access-users'],
  '/api/users/:id': ['can-access-users', 'can-access-specific-user'],
  '/api/orders': ['can-access-orders'],
  '/api/orders/:id': ['can-access-orders', 'can-access-specific-order'],
  '/api/admin': ['admin-only'],
  '/api/checklist': ['checklist-access-policy']
  // Add more route mappings as needed
}

// Helper function to get policies for a route
function getPoliciesForRoute (path: string, method: string): string[] {
  // Check exact path match first
  if (routePolicyMap[path]) {
    return routePolicyMap[path]
  }

  // Check pattern matches (for routes with parameters)
  for (const routePattern of Object.keys(routePolicyMap)) {
    const pattern = routePattern.replace(/:[^/]+/g, '[^/]+')
    const regex = new RegExp(`^${pattern}$`)
    if (regex.test(path)) {
      return routePolicyMap[routePattern]
    }
  }

  // Default policy for unmatched routes
  return ['default-access']
}

// Global authorization middleware
export const globalAuthMiddleware = (request: Request, response: Response, next: NextFunction) => {
  try {
    const { path, method } = request
    const policies = getPoliciesForRoute(path, method)

    // Skip authorization for certain paths (optional)
    const skipAuthPaths = ['/health', '/metrics', '/docs']
    if (skipAuthPaths.includes(path)) {
      next()
      return
    }

    // Use the existing middleware logic
    // eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-var-requires
    const { can } = require('@sbl/authorization')

    return can({
      ABACInstance: abacInstance,
      policiesNames: policies
    })(request, response, next)
  } catch (error) {
    console.error('Authorization middleware error:', error)
    return response.status(500).json({
      error: 'Internal server error during authorization',
      message: 'Authorization service is currently unavailable'
    })
  }
}
