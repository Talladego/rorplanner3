import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  // Checked-in SDL. Refresh from the live API with `npm run schema:fetch` (see docs/graphql-codegen.md).
  schema: 'src/lib/schema.graphql',
  documents: 'graphql/**/*.graphql',
  generates: {
    'src/generated/graphql.ts': {
      plugins: [
        'typescript',
        'typescript-operations',
        'typed-document-node'
      ],
      config: {
        immutableTypes: true,
        enumsAsTypes: true,
        addDocBlocks: false
      }
    }
  }
};

export default config;
