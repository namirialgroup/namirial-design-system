export const appName = 'Namirial Design System';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

// Root-type versioning: content lives under /docs/v1 and /docs/v2.
// `defaultVersion` is the version shown when opening /docs and the target of
// "unversioned" navigation links. The only place to change when bumping the version.
export const defaultVersion: string = 'v2';
export const defaultDocsRoute = `${docsRoute}/${defaultVersion}`;

// GitHub repository info. The docs app lives in a subfolder of the repo, so
// `contentDir` is the path of the MDX content from the repository root.
export const gitConfig = {
  user: 'namirialgroup',
  repo: 'namirial-design-system',
  branch: 'main',
  contentDir: 'guidelines/content/docs',
};
