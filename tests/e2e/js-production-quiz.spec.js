import { expect, test } from "@playwright/test";

for (const locale of ["fr", "en"]) {
  test(`production DOM quiz rejects a hidden focus target and assesses safe list updates in ${locale}`, async ({ page }) => {
    if (locale === "en") {
      await page.goto("/");
      await page.getByRole("button", { name: "Passer en anglais" }).click();
    }
    await page.goto("/learn/javascript/js-dom-production/js-hardening-production-quiz", { waitUntil: "networkidle" });
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText(locale === "fr" ? "La modale se ferme avec Escape. Où placer le focus ensuite ?" : "The dialog closes with Escape. Where should focus go next?")).toBeVisible();
    await dialog.getByRole("button", { name: locale === "fr" ? /bouton Fermer maintenant masqué/ : /now-hidden Close button/ }).click();
    await dialog.getByRole("button", { name: locale === "fr" ? "Valider" : "Check", exact: true }).click();
    await expect(dialog.getByText(locale === "fr" ? /retour au déclencheur permet/ : /Returning to the trigger lets/)).toBeVisible();
    await dialog.getByRole("button", { name: locale === "fr" ? "Question suivante" : "Next question" }).click();
    await expect(dialog.getByText(locale === "fr" ? /liste de tâches reçoit une saisie/ : /task list receives user input/)).toBeVisible();
    await dialog.getByRole("button", { name: locale === "fr" ? /Insérer le titre avec textContent/ : /Insert the title with textContent/ }).click();
    await dialog.getByRole("button", { name: locale === "fr" ? /Déléguer les clics à la liste/ : /Delegate clicks to the list/ }).click();
    await dialog.getByRole("button", { name: locale === "fr" ? "Valider" : "Check", exact: true }).click();
    await expect(dialog.getByText(locale === "fr" ? /textContent traite la saisie comme des données/ : /textContent treats input as data/)).toBeVisible();
  });
}
