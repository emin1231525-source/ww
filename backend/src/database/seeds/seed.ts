import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';

dotenv.config();

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT, 10) || 5432,
  database: process.env.DATABASE_NAME || 'railops',
  username: process.env.DATABASE_USER || 'railops',
  password: process.env.DATABASE_PASSWORD || 'railops_secret_password',
  entities: [__dirname + '/../../**/*.entity{.ts,.js}'],
  synchronize: false,
});

async function seed() {
  await dataSource.initialize();
  console.log('Database connected. Running seeds...');

  // Seed super admin user
  const hashedPassword = await bcrypt.hash('Admin@RailOps2024!', 12);

  await dataSource.query(`
    INSERT INTO users (id, email, password_hash, first_name, last_name, role, is_active, created_at, updated_at)
    VALUES (
      gen_random_uuid(),
      'admin@railops.de',
      '${hashedPassword}',
      'System',
      'Administrator',
      'super_admin',
      true,
      NOW(),
      NOW()
    )
    ON CONFLICT (email) DO NOTHING;
  `);

  console.log('Seeded: Super admin user (admin@railops.de)');

  // Seed departments
  await dataSource.query(`
    INSERT INTO departments (id, name, code, description, created_at, updated_at)
    VALUES
      (gen_random_uuid(), 'Geschaeftsfuehrung', 'GF', 'Geschaeftsfuehrung und Unternehmensleitung', NOW(), NOW()),
      (gen_random_uuid(), 'Disposition', 'DISPO', 'Fahrzeugdisposition und Schichtplanung', NOW(), NOW()),
      (gen_random_uuid(), 'Verwaltung & HR', 'HR', 'Personal und Verwaltung', NOW(), NOW()),
      (gen_random_uuid(), 'Ressourcenmanagement', 'RM', 'Ressourcen- und Kapazitaetsplanung', NOW(), NOW()),
      (gen_random_uuid(), 'Finanzen & Buchhaltung', 'FIN', 'Finanzabteilung und Buchhaltung', NOW(), NOW())
    ON CONFLICT (code) DO NOTHING;
  `);

  console.log('Seeded: Departments');

  // Seed certificate types
  await dataSource.query(`
    INSERT INTO certificate_types (id, name, code, description, validity_months, is_mandatory, created_at, updated_at)
    VALUES
      (gen_random_uuid(), 'Triebfahrzeugfuehrerschein', 'TFF', 'EU Triebfahrzeugfuehrerschein gemaess TFVO', 60, true, NOW(), NOW()),
      (gen_random_uuid(), 'Streckenkundenachweis', 'SKN', 'Streckenkundenachweis fuer zugelassene Strecken', 24, true, NOW(), NOW()),
      (gen_random_uuid(), 'Fahrzeugkundenachweis', 'FKN', 'Fahrzeugkundenachweis fuer zugelassene Fahrzeuge', 24, true, NOW(), NOW()),
      (gen_random_uuid(), 'Ersthelfer', 'EH', 'Ersthelfer Ausbildungsnachweis', 24, true, NOW(), NOW()),
      (gen_random_uuid(), 'Arbeitsschutzunterweisung', 'ASU', 'Jaehrliche Arbeitsschutzunterweisung', 12, true, NOW(), NOW()),
      (gen_random_uuid(), 'Betriebsarztuntersuchung', 'BAU', 'Betriebsaerztliche Tauglichkeitsuntersuchung', 36, true, NOW(), NOW()),
      (gen_random_uuid(), 'Rangierausbildung', 'RANG', 'Rangierausbildung und -pruefung', 36, false, NOW(), NOW()),
      (gen_random_uuid(), 'Gefahrgutbeauftragter', 'GGB', 'Gefahrgutbeauftragter Zertifikat', 60, false, NOW(), NOW())
    ON CONFLICT (code) DO NOTHING;
  `);

  console.log('Seeded: Certificate types');

  await dataSource.destroy();
  console.log('Seeding complete.');
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
