import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.8.0:0',
  releaseNotes: {
    en_US: `Updated Papra to 26.8.0.

- New: admins can delete organizations from the admin panel
- New: Korean language
- Fix: the server no longer crashes when a document upload is interrupted
- Fix: sorting by file name on the Documents page sorts alphabetically
- Fix: PDF previews no longer go blank after reopening a document
- Fix: empty files in ingestion folders wait until they contain data
- Security: tagging rules can only use tags from their own organization

[Full release notes](https://github.com/papra-hq/papra/releases/tag/%40papra%2Fapp%4026.8.0)`,
    es_ES: `Papra actualizado a 26.8.0.

- Nuevo: los administradores pueden eliminar organizaciones desde el panel de administración
- Nuevo: idioma coreano
- Corrección: el servidor ya no se bloquea cuando se interrumpe la subida de un documento
- Corrección: ordenar por nombre de archivo en la página de Documentos ordena alfabéticamente
- Corrección: las vistas previas de PDF ya no quedan en blanco al volver a abrir un documento
- Corrección: los archivos vacíos en las carpetas de ingesta esperan hasta contener datos
- Seguridad: las reglas de etiquetado solo pueden usar etiquetas de su propia organización

[Notas de la versión completas](https://github.com/papra-hq/papra/releases/tag/%40papra%2Fapp%4026.8.0)`,
    de_DE: `Papra auf 26.8.0 aktualisiert.

- Neu: Administratoren können Organisationen im Admin-Bereich löschen
- Neu: Koreanische Sprache
- Behoben: Der Server stürzt nicht mehr ab, wenn ein Dokument-Upload unterbrochen wird
- Behoben: Die Sortierung nach Dateiname auf der Dokumentenseite sortiert alphabetisch
- Behoben: PDF-Vorschauen bleiben nach erneutem Öffnen eines Dokuments nicht mehr leer
- Behoben: Leere Dateien in Import-Ordnern werden erst übernommen, wenn sie Daten enthalten
- Sicherheit: Tagging-Regeln können nur Tags ihrer eigenen Organisation verwenden

[Vollständige Versionshinweise](https://github.com/papra-hq/papra/releases/tag/%40papra%2Fapp%4026.8.0)`,
    pl_PL: `Zaktualizowano Papra do wersji 26.8.0.

- Nowość: administratorzy mogą usuwać organizacje z panelu administracyjnego
- Nowość: język koreański
- Poprawka: serwer nie ulega już awarii po przerwaniu przesyłania dokumentu
- Poprawka: sortowanie według nazwy pliku na stronie Dokumenty działa alfabetycznie
- Poprawka: podglądy PDF nie są już puste po ponownym otwarciu dokumentu
- Poprawka: puste pliki w folderach importu czekają, aż będą zawierać dane
- Bezpieczeństwo: reguły tagowania mogą używać tylko tagów z własnej organizacji

[Pełne informacje o wydaniu](https://github.com/papra-hq/papra/releases/tag/%40papra%2Fapp%4026.8.0)`,
    fr_FR: `Papra mis à jour vers 26.8.0.

- Nouveau : les administrateurs peuvent supprimer des organisations depuis le panneau d’administration
- Nouveau : langue coréenne
- Correctif : le serveur ne plante plus lorsqu’un envoi de document est interrompu
- Correctif : le tri par nom de fichier sur la page Documents est désormais alphabétique
- Correctif : les aperçus PDF ne deviennent plus vides après la réouverture d’un document
- Correctif : les fichiers vides des dossiers d’ingestion attendent de contenir des données
- Sécurité : les règles d’étiquetage ne peuvent utiliser que les étiquettes de leur propre organisation

[Notes de version complètes](https://github.com/papra-hq/papra/releases/tag/%40papra%2Fapp%4026.8.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
