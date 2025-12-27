DROP TABLE IF EXISTS commande CASCADE;
DROP TABLE IF EXISTS client CASCADE;

-- Table client
CREATE TABLE client (
  id          BIGSERIAL PRIMARY KEY,
  nom         TEXT NOT NULL,
  email       TEXT UNIQUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Table commande
CREATE TABLE commande (
  id           BIGSERIAL PRIMARY KEY,
  client_id    BIGINT NOT NULL REFERENCES client(id) ON DELETE RESTRICT,
  reference    TEXT NOT NULL UNIQUE,
  statut       TEXT NOT NULL DEFAULT 'PENDING'
               CHECK (statut IN ('PENDING','PAID','CANCELED')),
  montant      NUMERIC(12,2) NOT NULL CHECK (montant >= 0),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Données clients
INSERT INTO client (nom, email) VALUES
('Ahmed El Idrissi', 'ahmed@example.com'),
('Sara Bennani',     'sara@example.com'),
('Youssef Amrani',   'youssef@example.com');

-- Données commandes
INSERT INTO commande (client_id, reference, statut, montant) VALUES
(1, 'CMD-2025-0001', 'PENDING',  1200.00),
(1, 'CMD-2025-0002', 'PAID',      350.50),
(2, 'CMD-2025-0003', 'PAID',      999.99),
(3, 'CMD-2025-0004', 'CANCELED',   80.00);