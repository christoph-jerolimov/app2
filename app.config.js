/**
 * Extends app.json for the GitHub Pages build (.github/workflows/deploy-pages.yml).
 *
 * When GITHUB_PAGES is set, the web app is exported as static files and all URLs are
 * prefixed with PAGES_BASE_PATH (for example "/app2"), because a project page is served
 * from https://<owner>.github.io/<repo>/. Without it, app.json is used unchanged.
 */
module.exports = ({ config }) => {
  if (!process.env.GITHUB_PAGES) return config;

  return {
    ...config,
    web: { ...config.web, output: 'static' },
    experiments: { ...config.experiments, baseUrl: process.env.PAGES_BASE_PATH ?? '' },
  };
};
