// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.practiseready.com',
  integrations: [
    starlight({
      title: 'PractiseReady Docs',
      description: 'Help and documentation for PractiseReady — confidence in competence.',
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: 'Getting Started', autogenerate: { directory: 'getting-started' } },
        { label: 'Administrators', autogenerate: { directory: 'administrators' } },
        {
          label: 'Using PractiseReady',
          items: [
            { label: 'Competencies', autogenerate: { directory: 'using/competencies' } },
            { label: 'Assessments', autogenerate: { directory: 'using/assessments' } },
            { label: 'CQC preparedness', autogenerate: { directory: 'using/cqc' } },
            { label: 'Org structure', autogenerate: { directory: 'using/org-structure' } },
          ],
        },
        { label: 'FAQ', autogenerate: { directory: 'faq' } },
        { label: 'Release notes', autogenerate: { directory: 'release-notes' } },
      ],
    }),
  ],
});
