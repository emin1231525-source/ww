import { SetMetadata } from '@nestjs/common';

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  GESCHAEFTSFUEHRUNG = 'geschaeftsfuehrung',
  VERWALTUNG_HR = 'verwaltung_hr',
  DISPOSITION = 'disposition',
  RESSOURCENMANAGEMENT = 'ressourcenmanagement',
  FINANZABTEILUNG = 'finanzabteilung',
  BUCHHALTUNG = 'buchhaltung',
  MITARBEITER = 'mitarbeiter',
  READONLY = 'readonly',
}

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
