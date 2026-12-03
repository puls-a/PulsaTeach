/* global __PULSATEACH_DEPLOYMENT__ */
const build = typeof __PULSATEACH_DEPLOYMENT__ === "undefined" ? null : __PULSATEACH_DEPLOYMENT__;

export function createDeploymentInfo({ isoDate, commit, deploymentId } = {}) {
  if (!deploymentId || !isoDate || Number.isNaN(Date.parse(isoDate))) return null;
  const date = new Date(isoDate);
  const sha = /^[a-f\d]{40}$/i.test(commit || "") ? commit.toLowerCase() : null;
  return {
    isoDate: date.toISOString(),
    label: {
      fr: new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" }).format(date),
      en: new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" }).format(date)
    },
    commit: sha
  };
}

export const deploymentInfo = createDeploymentInfo(build || {});
