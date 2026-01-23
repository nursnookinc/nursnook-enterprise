# NursNook - Healthcare Social Platform

## Overview
NursNook is a healthcare-compliant social platform designed exclusively for nursing professionals, integrating digital community building with real-world event coordination.

## Technology Stack

### Frontend
- **Vue.js 3** with Composition API & TypeScript
- **Nuxt.js 3** for SSR, SSG, and routing
- **TailwindCSS** for healthcare design system
- **Pinia** for state management
- **VueUse** for composition utilities

### Backend
- **Node.js 18+** LTS runtime
- **Nuxt.js Server API** for integrated backend routes
- **NextAuth.js** for authentication (HIPAA compliant)

### Database
- **PostgreSQL 15+** for primary data
- **Prisma ORM** for type-safe database operations
- **Redis** for session storage and caching

### Infrastructure
- **Docker** for containerization
- **Swiss Hosting** for GDPR compliance
- **GitHub Actions** for CI/CD

## Development

### Setup
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint
npm run lint:fix
```

### Environment Variables
Create a `.env` file with:
```
DATABASE_URL="postgresql://..."
JWT_SECRET="your-jwt-secret"
NEXTAUTH_SECRET="your-nextauth-secret"
API_URL="http://localhost:3000/api"
```

## Project Structure

```
nursnook.com/
├── assets/              # Static assets
├── components/          # Vue components
├── layouts/            # Nuxt layouts
├── pages/              # Nuxt pages
├── server/             # Server API routes
├── stores/             # Pinia stores
├── types/              # TypeScript definitions
├── prisma/             # Database schema
├── nuxt.config.ts      # Nuxt configuration
├── tailwind.config.js  # TailwindCSS configuration
└── package.json        # Dependencies
```

## Features

### Core MVP Features
- Professional nurse profiles with verification
- Local event discovery (Nookups)
- Content sharing (Nookles)
- Direct messaging
- Location-based networking

### Healthcare Compliance
- HIPAA compliant configurations
- Swiss data residency for GDPR compliance
- Professional verification system
- Privacy-first design

## Deployment

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm run preview
```

## Contributing

1. Follow the established code style
2. Use TypeScript for type safety
3. Write tests for new features
4. Ensure HIPAA compliance in all implementations

## License

© Copyright 2023-2026 Nursnook, Inc. A Delaware Corporation. All rights reserved.

**Step Wide. The place is yours.**
