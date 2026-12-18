import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.8.0:0',
  releaseNotes: {
    en_US:
      'Updates Papra to 26.8.0, which ships Node.js 26.15.1 and fixes CVE-2026-143945 and the December 9, 2026 Node.js security release. Also restricts tagging rules to tags from their own organization, fixes a server crash on interrupted uploads, and lets admins delete organizations.',
    es_ES:
      'Actualiza Papra a 26.8.0, que incluye Node.js 26.15.1 y corrige CVE-2026-143945 y la versión de seguridad de Node.js del 9 de diciembre de 2026. También limita las reglas de etiquetado a etiquetas de su propia organización, corrige un fallo del servidor en subidas interrumpidas y permite a los administradores eliminar organizaciones.',
    de_DE:
      'Aktualisiert Papra auf 26.8.0 mit Node.js 26.15.1 und behebt CVE-2026-143945 sowie die Node.js-Sicherheitsversion vom 9. Dezember 2026. Außerdem beschränkt es Tagging-Regeln auf Tags der eigenen Organisation, behebt einen Serverabsturz bei abgebrochenen Uploads und erlaubt Administratoren, Organisationen zu löschen.',
    pl_PL:
      'Aktualizuje Papra do 26.8.0, które zawiera Node.js 26.15.1 i naprawia CVE-2026-143945 oraz wydanie bezpieczeństwa Node.js z 9 grudnia 2026. Ogranicza też reguły tagowania do tagów z własnej organizacji, naprawia awarię serwera przy przerwanym przesyłaniu i pozwala administratorom usuwać organizacje.',
    fr_FR:
      'Met à jour Papra vers 26.8.0, qui embarque Node.js 26.15.1 et corrige CVE-2026-143945 ainsi que la version de sécurité Node.js du 9 décembre 2026. Limite aussi les règles d’étiquetage aux étiquettes de leur propre organisation, corrige un plantage du serveur lors d’envois interrompus et permet aux administrateurs de supprimer des organisations.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
