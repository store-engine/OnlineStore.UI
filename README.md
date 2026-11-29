# OnlineStore.UI

React-based frontend for the Online Store microservices application.

## Overview

This is the user-facing interface for the OnlineStore application, providing:
- Product browsing and search
- Shopping cart management
- User authentication and profile management
- Order history and status tracking
- Responsive design for desktop and mobile

## Technology Stack

- **Framework**: React
- **Build Tool**: Node.js toolchain (Vite)
- **Styling**: Modern CSS/CSS-in-JS
- **State Management**: React hooks
- **API Integration**: GraphQL via Apollo Client or similar

## Prerequisites

- Node.js 18+ 
- npm or yarn package manager

## Getting Started

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3000` (or the port shown in terminal)

3. **Preview production build**:
   ```bash
   npm run preview
   ```

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Development Workflow

### Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Create production build
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run code linter (if configured)
- `npm run test` - Run tests (if configured)

### Environment Configuration

Configure API endpoints and other environment variables through:
- `.env` - Local development overrides
- `.env.production` - Production configuration
- Build-time variables via import.meta.env

### Docker Deployment

The UI can be deployed as a containerized Node.js application:

```bash
docker build -t onlinestore-ui .
docker run -p 3000:3000 onlinestore-ui
```

Or as a static site served from nginx (see [OnlineStore.LocalEnvironment](../OnlineStore.LocalEnvironment) for Docker Compose examples).

## Architecture

### Component Structure

```
src/
├── components/      # Reusable React components
├── pages/           # Page-level components
├── hooks/           # Custom React hooks
├── services/        # API and utility services
├── styles/          # Global styles and theme
├── utils/           # Helper functions
└── App.jsx          # Root component
```

### Integration with Gateway

The frontend connects to the GraphQL Gateway (`OnlineStore.Gateway`) for all backend communication:

```javascript
// Example API call to the unified GraphQL endpoint
const response = await fetch('http://localhost:5000/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
  body: JSON.stringify({ query: '...' })
});
```

## Running with Docker Compose

For local development with all services, use the Docker Compose setup:

```bash
cd ../OnlineStore.LocalEnvironment
./run_all.ps1
```

This starts all microservices, databases, and the frontend at `http://localhost:3000`.

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make changes and commit with clear messages
3. Push to branch: `git push origin feature/my-feature`
4. Submit a pull request

## Troubleshooting

### Port Already in Use
If port 3000 is in use, Vite will use the next available port. Check terminal output for the actual URL.

### API Connection Issues
- Ensure the GraphQL Gateway is running at `http://localhost:5000`
- Check browser console for CORS errors
- Verify API endpoints in environment configuration

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json
npm install
```

## Related Services

- **Gateway**: [OnlineStore.Gateway](../OnlineStore.Gateway) - GraphQL gateway
- **Local Environment**: [OnlineStore.LocalEnvironment](../OnlineStore.LocalEnvironment) - Docker Compose setup
- **Auth Service**: [OnlineStore.AuthService](../OnlineStore.AuthService) - Authentication backend
- **Product Service**: [OnlineStore.ProductService](../OnlineStore.ProductService) - Product catalog
- **Order Service**: [OnlineStore.OrderService](../OnlineStore.OrderService) - Order management

## License

See LICENSE file in repository root.