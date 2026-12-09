import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '26.7.1:1',
  releaseNotes: {
    en_US:
      'Fixes memory use growing while Papra runs, and stopping Papra no longer waits on a health check that is still running.',
    es_ES:
      'Corrige el aumento del uso de memoria mientras Papra está en ejecución, y detener Papra ya no espera a que termine una comprobación de estado en curso.',
    de_DE:
      'Behebt einen während der Laufzeit von Papra ansteigenden Speicherverbrauch, und das Stoppen von Papra wartet nicht mehr auf eine noch laufende Zustandsprüfung.',
    pl_PL:
      'Naprawia wzrost zużycia pamięci podczas działania Papra, a zatrzymanie Papra nie czeka już na trwające sprawdzenie stanu.',
    fr_FR:
      "Corrige l'augmentation de la consommation de mémoire pendant le fonctionnement de Papra, et l'arrêt de Papra n'attend plus la fin d'une vérification d'état en cours.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
