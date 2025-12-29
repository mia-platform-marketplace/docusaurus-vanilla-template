# Docusaurus + TypeScript

This template provides a minimal setup for Docusaurus documentation site with TypeScript support.

## What is Docusaurus?

Docusaurus is a static site generator designed to build documentation websites. It provides:

- 📝 **Markdown-based**: Write your docs in Markdown with MDX support
- ⚡ **Fast**: Built on React and optimized for performance
- 🎨 **Customizable**: Easy to customize with your own branding
- 🔍 **Search**: Built-in search functionality
- 🌍 **i18n**: Internationalization support out of the box

## Package Manager

This project uses **Yarn 4 (Berry)** for dependency management. The Yarn version is managed via Corepack (included in Node.js 16.10+).

```bash
# Install dependencies
yarn install

# Check Yarn version (should be 4.x.x)
yarn --version
```

## Getting Started

### Development

Start the development server:

```bash
yarn start
```

This command starts a local development server and opens up a browser window at `http://localhost:3000`. Most changes are reflected live without having to restart the server.

### Building for Production

Build the documentation for production:

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

**Important:** Always run `yarn build` before building the Docker image. The Dockerfile expects the build artifacts in the `build` directory.

### Local Production Preview

Test your production build locally:

```bash
yarn serve
```

## Docker Deployment

To deploy with Docker:

```bash
# Build the documentation
yarn build

# Build the Docker image
docker build -t my-docs-app .

# Run the container
docker run -d -p 8080:8080 my-docs-app
```

The documentation will be available at `http://localhost:8080`.

## Project Structure

```
docusaurus-vanilla-template/
├── docs/                    # Documentation files
│   ├── intro.md            # Introduction page
│   ├── hello.md            # Hello example page
│   └── guides/             # Guides section
│       └── overview.md
├── src/
│   ├── css/
│   │   └── custom.css      # Custom styles
│   └── pages/              # Custom pages
│       └── index.tsx       # Homepage
├── static/                  # Static files (images, etc.)
├── docusaurus.config.ts    # Docusaurus configuration
├── sidebars.ts             # Sidebar configuration
└── package.json
```

## Documentation

### Adding New Pages

Create a new Markdown file in the `docs/` directory:

```markdown
---
sidebar_position: 3
---

# My New Page

Content goes here...
```

### Organizing the Sidebar

Edit `sidebars.ts` to organize your documentation structure:

```typescript
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'My Category',
      items: ['intro', 'my-new-page'],
    },
  ],
};
```

### Customization

- **Colors and theme**: Edit `src/css/custom.css`
- **Site configuration**: Edit `docusaurus.config.ts`
- **Homepage**: Edit `src/pages/index.tsx`

## Features

### Code Blocks

Docusaurus supports syntax highlighting for many languages:

\`\`\`javascript
function hello() {
  console.log('Hello from Docusaurus!');
}
\`\`\`

### Callouts

Use callouts to highlight important information:

:::tip
This is a tip!
:::

:::info
This is an info callout.
:::

:::warning
This is a warning.
:::

:::danger
This is dangerous!
:::

### Tabs

Create tabbed content easily:

```mdx
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="js" label="JavaScript">
    // JavaScript code
  </TabItem>
  <TabItem value="ts" label="TypeScript">
    // TypeScript code
  </TabItem>
</Tabs>
```

## Learn More

- [Docusaurus Documentation](https://docusaurus.io/docs)
- [Docusaurus GitHub](https://github.com/facebook/docusaurus)
- [Markdown Guide](https://www.markdownguide.org/)

## License

SEE LICENSE IN LICENSE
