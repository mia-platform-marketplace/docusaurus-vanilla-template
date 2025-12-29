# AI Instructions for Docusaurus Template

This template is a Docusaurus-based documentation site. When working with this template:

## Project Structure
- `docs/` - Contains all documentation pages in Markdown format
- `src/pages/` - Custom React pages (like the homepage)
- `src/css/` - Custom CSS styling
- `blog/` - Blog posts (optional)
- `static/` - Static assets (images, files, etc.)
- `docusaurus.config.ts` - Main configuration file
- `sidebars.ts` - Sidebar navigation structure

## Key Technologies
- **Docusaurus 3.x** - Static site generator
- **React 18** - UI framework
- **TypeScript** - Type safety
- **MDX** - Enhanced Markdown with React components

## Development Guidelines

### Adding Documentation Pages
1. Create `.md` or `.mdx` files in the `docs/` directory
2. Add frontmatter with `sidebar_position` to control order
3. Update `sidebars.ts` if creating new categories

### Customization
- **Theme colors**: Edit CSS variables in `src/css/custom.css`
- **Site config**: Modify `docusaurus.config.ts`
- **Homepage**: Edit `src/pages/index.tsx`
- **Navigation**: Update navbar items in `docusaurus.config.ts`

### Building
- Development: `yarn start`
- Production build: `yarn build`
- Preview build: `yarn serve`

### Docker Deployment
- Build command outputs to `build/` directory
- Use provided Dockerfile with nginx
- Default port: 8080

## Best Practices
1. Use descriptive sidebar positions for logical ordering
2. Include frontmatter in all documentation pages
3. Use callouts (:::tip, :::warning, etc.) for important info
4. Keep documentation organized in logical categories
5. Test all links before deploying

## Common Tasks

### Add a new doc page
```bash
# Create file: docs/new-page.md
---
sidebar_position: 4
---
# New Page Title
Content here...
```

### Add a new category
```typescript
// In sidebars.ts
{
  type: 'category',
  label: 'New Category',
  items: ['page1', 'page2'],
}
```

### Change theme colors
```css
/* In src/css/custom.css */
:root {
  --ifm-color-primary: #your-color;
}
```

This template follows Mia Platform conventions and is ready for deployment.
