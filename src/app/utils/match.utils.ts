import { Match } from '../models/match.model';

/**
 * Verifica si se puede apostar en un partido
 * Las apuestas se cierran 1 hora antes del inicio del partido
 * No se puede apostar si el partido ya tiene resultado
 * @param match El partido a verificar
 * @returns true si se puede apostar, false si ya pasó el deadline o tiene resultado
 */
export function canBetOnMatch(match: Match): boolean {
  if (!match.dateTime) {
    return false;
  }

  // Si el partido ya tiene resultado, no se puede apostar
  if (match.result && match.result.homeScore !== null && match.result.awayScore !== null) {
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
 * @returns El tiempo restante en milisegundos o null si ya pasó
 */
export function getBettingDeadlineTime(match: Match): number | null {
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
  
  return diffInMs;
}

/**
 * Formatea el tiempo restante en un formato legible
 * Si es mayor a 24 horas, muestra meses, días, horas y minutos
 * @param diffInMs Diferencia en milisegundos
 * @returns String formateado con el tiempo restante
 */
export function formatBettingDeadlineTime(diffInMs: number): string {
  if (diffInMs <= 0) {
    return '0 minutos';
  }

  const diffInSeconds = Math.floor(diffInMs / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);
  const diffInMonths = Math.floor(diffInDays / 30);

  const parts: string[] = [];

  if (diffInMonths > 0) {
    parts.push(`${diffInMonths} ${diffInMonths === 1 ? 'mes' : 'meses'}`);
  }

  const remainingDays = diffInDays % 30;
  if (remainingDays > 0) {
    parts.push(`${remainingDays} ${remainingDays === 1 ? 'día' : 'días'}`);
  }

  const remainingHours = diffInHours % 24;
  if (remainingHours > 0 || parts.length === 0) {
    parts.push(`${remainingHours} ${remainingHours === 1 ? 'hora' : 'horas'}`);
  }

  const remainingMinutes = diffInMinutes % 60;
  if (remainingMinutes > 0 || parts.length === 0) {
    parts.push(`${remainingMinutes} ${remainingMinutes === 1 ? 'minuto' : 'minutos'}`);
  }

  return parts.join(', ');
}

