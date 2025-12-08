import { Match } from '../models/match.model';

/**
 * Verifica si se puede apostar en un partido
 * Las apuestas se cierran 1 hora antes del inicio del partido
 * @param match El partido a verificar
 * @returns true si se puede apostar, false si ya pasó el deadline
 */
export function canBetOnMatch(match: Match): boolean {
  if (!match.dateTime) {
    return false;
  }

  const now = new Date();
  const matchDate = new Date(match.dateTime);
  
  // Calcular la diferencia en milisegundos
  const diffInMs = matchDate.getTime() - now.getTime();
  const diffInHours = diffInMs / (1000 * 60 * 60);
  
  // Se puede apostar si faltan más de 1 hora para el partido
  return diffInHours > 1;
}

/**
 * Obtiene el tiempo restante hasta que se cierre la apuesta (1 hora antes del partido)
 * @param match El partido
 * @returns El tiempo restante en formato legible o null si ya pasó
 */
export function getBettingDeadlineTime(match: Match): string | null {
  if (!match.dateTime) {
    return null;
  }

  const now = new Date();
  const matchDate = new Date(match.dateTime);
  const deadlineDate = new Date(matchDate.getTime() - 60 * 60 * 1000); // 1 hora antes
  
  const diffInMs = deadlineDate.getTime() - now.getTime();
  
  if (diffInMs <= 0) {
    return null; // Ya pasó el deadline
  }
  
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInMinutes = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60));
  
  if (diffInHours > 0) {
    return `${diffInHours}h ${diffInMinutes}m`;
  } else {
    return `${diffInMinutes}m`;
  }
}

