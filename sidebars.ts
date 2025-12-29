import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['intro', 'hello'],
    },
    {
      type: 'category',
      label: 'Guides',
      items: ['guides/overview'],
    },
  ],
};

export default sidebars;
