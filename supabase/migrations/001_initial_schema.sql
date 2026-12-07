-- ============================================================================
-- MAHAL PRIME - Student Accommodation Marketplace
-- Initial Database Schema Migration
-- ============================================================================
-- Supabase / PostgreSQL
-- Version: 001
-- Description: Complete schema with tables, enums, indexes, RLS, triggers
-- ============================================================================

-- ==========================================================================
-- 0. EXTENSIONS
-- ==========================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==========================================================================
-- 1. CUSTOM ENUM TYPES
-- ==========================================================================

CREATE TYPE user_role AS ENUM ('renter', 'owner', 'admin');

CREATE TYPE property_type AS ENUM ('kost', 'apartemen', 'kontrakan', 'rumah');

CREATE TYPE gender_policy AS ENUM ('putra', 'putri', 'campur');

CREATE TYPE property_status AS ENUM (
  'draft',
  'pending_review',
  'published',
  'suspended',
  'archived'
);

CREATE TYPE room_type AS ENUM ('single', 'double', 'triple');

CREATE TYPE bathroom_type AS ENUM ('dalam', 'luar');

CREATE TYPE amenity_category AS ENUM ('room', 'property', 'utility');

CREATE TYPE booking_status AS ENUM (
  'draft',
  'pending_owner',
  'approved',
  'awaiting_payment',
  'confirmed',
  'rejected',
  'cancelled',
  'completed',
  'refund_pending',
  'refunded'
);

CREATE TYPE payment_gateway AS ENUM ('midtrans', 'xendit', 'manual');

CREATE TYPE payment_status AS ENUM (
  'pending',
  'processing',
  'success',
  'failed',
  'expired',
  'refunded',
  'cancelled'
);

CREATE TYPE refund_status AS ENUM ('pending', 'approved', 'processed', 'rejected');

CREATE TYPE report_target_type AS ENUM ('property', 'user', 'review', 'message');

CREATE TYPE report_status AS ENUM ('pending', 'investigating', 'resolved', 'dismissed');

-- ==========================================================================
-- 2. UTILITY FUNCTIONS
-- ==========================================================================

-- Auto-update updated_at timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Generate booking reference like 'MP-A1B2C3'
CREATE OR REPLACE FUNCTION generate_booking_ref()
RETURNS TRIGGER AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result TEXT := 'MP-';
  i INT;
BEGIN
  IF NEW.booking_ref IS NULL OR NEW.booking_ref = '' THEN
    FOR i IN 1..6 LOOP
      result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
    END LOOP;

    -- Ensure uniqueness (retry up to 10 times)
    WHILE EXISTS (SELECT 1 FROM bookings WHERE booking_ref = result) LOOP
      result := 'MP-';
      FOR i IN 1..6 LOOP
        result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
      END LOOP;
    END LOOP;

    NEW.booking_ref = result;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Calculate distance in meters between two lat/lng points (Haversine formula)
CREATE OR REPLACE FUNCTION calculate_distance_meters(
  lat1 DOUBLE PRECISION,
  lng1 DOUBLE PRECISION,
  lat2 DOUBLE PRECISION,
  lng2 DOUBLE PRECISION
)
RETURNS DOUBLE PRECISION AS $$
DECLARE
  R CONSTANT DOUBLE PRECISION := 6371000; -- Earth radius in meters
  d_lat DOUBLE PRECISION;
  d_lng DOUBLE PRECISION;
  a DOUBLE PRECISION;
  c DOUBLE PRECISION;
BEGIN
  d_lat := radians(lat2 - lat1);
  d_lng := radians(lng2 - lng1);
  a := sin(d_lat / 2) ^ 2
     + cos(radians(lat1)) * cos(radians(lat2)) * sin(d_lng / 2) ^ 2;
  c := 2 * atan2(sqrt(a), sqrt(1 - a));
  RETURN R * c;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Helper: check if current user has admin role
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM users
    WHERE id = auth.uid()
      AND role = 'admin'
      AND is_active = TRUE
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Helper: check if current user owns a property
CREATE OR REPLACE FUNCTION is_property_owner(p_property_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM properties
    WHERE id = p_property_id
      AND owner_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Helper: check if current user is a conversation participant
CREATE OR REPLACE FUNCTION is_conversation_participant(p_conversation_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM conversation_participants
    WHERE conversation_id = p_conversation_id
      AND user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- ==========================================================================
-- 3. TABLES
-- ==========================================================================

-- --------------------------------------------------------------------------
-- 3.1  users (extends auth.users)
-- --------------------------------------------------------------------------
CREATE TABLE users (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT        NOT NULL,
  email       TEXT        NOT NULL UNIQUE,
  phone       TEXT,
  avatar_url  TEXT,
  role        user_role   NOT NULL DEFAULT 'renter',
  is_active   BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_is_active ON users(is_active);

-- --------------------------------------------------------------------------
-- 3.2  universities
-- --------------------------------------------------------------------------
CREATE TABLE universities (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       TEXT    NOT NULL,
  short_name TEXT,
  logo_url   TEXT,
  city       TEXT    NOT NULL DEFAULT 'Medan',
  website    TEXT,
  is_active  BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_universities_city ON universities(city);
CREATE INDEX idx_universities_is_active ON universities(is_active);

-- --------------------------------------------------------------------------
-- 3.3  campuses
-- --------------------------------------------------------------------------
CREATE TABLE campuses (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  university_id UUID    NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  name          TEXT    NOT NULL,
  address       TEXT,
  city          TEXT    NOT NULL DEFAULT 'Medan',
  latitude      DOUBLE PRECISION,
  longitude     DOUBLE PRECISION,
  is_main_campus BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_campuses_university_id ON campuses(university_id);
CREATE INDEX idx_campuses_city ON campuses(city);

-- --------------------------------------------------------------------------
-- 3.4  renter_profiles
-- --------------------------------------------------------------------------
CREATE TABLE renter_profiles (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  university_id   UUID REFERENCES universities(id) ON DELETE SET NULL,
  graduation_year INT,
  bio             TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_renter_profiles_user_id ON renter_profiles(user_id);
CREATE INDEX idx_renter_profiles_university_id ON renter_profiles(university_id);

-- --------------------------------------------------------------------------
-- 3.5  owner_profiles
-- --------------------------------------------------------------------------
CREATE TABLE owner_profiles (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  business_name     TEXT,
  id_number_hash    TEXT,        -- hashed KYC ID number (KTP)
  is_verified       BOOLEAN NOT NULL DEFAULT FALSE,
  verification_date TIMESTAMPTZ,
  bank_name         TEXT,
  bank_account      TEXT,        -- placeholder for encrypted bank account
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_owner_profiles_user_id ON owner_profiles(user_id);
CREATE INDEX idx_owner_profiles_is_verified ON owner_profiles(is_verified);

-- --------------------------------------------------------------------------
-- 3.6  properties
-- --------------------------------------------------------------------------
CREATE TABLE properties (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id      UUID            NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name          TEXT            NOT NULL,
  slug          TEXT            NOT NULL UNIQUE,
  type          property_type   NOT NULL,
  description   TEXT,
  address       TEXT            NOT NULL,
  neighborhood  TEXT,
  city          TEXT            NOT NULL DEFAULT 'Medan',
  postal_code   TEXT,
  latitude      DOUBLE PRECISION,
  longitude     DOUBLE PRECISION,
  gender_policy gender_policy   NOT NULL DEFAULT 'campur',
  status        property_status NOT NULL DEFAULT 'draft',
  is_featured   BOOLEAN         NOT NULL DEFAULT FALSE,
  min_price     BIGINT,         -- cached minimum room price in IDR
  created_at    TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- Property search indexes
CREATE INDEX idx_properties_owner_id ON properties(owner_id);
CREATE INDEX idx_properties_slug ON properties(slug);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_type ON properties(type);
CREATE INDEX idx_properties_gender_policy ON properties(gender_policy);
CREATE INDEX idx_properties_min_price ON properties(min_price);
CREATE INDEX idx_properties_is_featured ON properties(is_featured);
CREATE INDEX idx_properties_search ON properties(status, city, type, gender_policy, min_price);
CREATE INDEX idx_properties_location ON properties(latitude, longitude);

-- --------------------------------------------------------------------------
-- 3.7  property_images
-- --------------------------------------------------------------------------
CREATE TABLE property_images (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id   UUID    NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  url           TEXT    NOT NULL,
  alt_text      TEXT,
  display_order INT     NOT NULL DEFAULT 0,
  is_cover      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_property_images_property_id ON property_images(property_id);
CREATE INDEX idx_property_images_cover ON property_images(property_id, is_cover);

-- --------------------------------------------------------------------------
-- 3.8  property_campuses (proximity junction)
-- --------------------------------------------------------------------------
CREATE TABLE property_campuses (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id     UUID    NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  campus_id       UUID    NOT NULL REFERENCES campuses(id) ON DELETE CASCADE,
  distance_meters INT     NOT NULL DEFAULT 0,
  UNIQUE(property_id, campus_id)
);

CREATE INDEX idx_property_campuses_property_id ON property_campuses(property_id);
CREATE INDEX idx_property_campuses_campus_id ON property_campuses(campus_id);
CREATE INDEX idx_property_campuses_distance ON property_campuses(campus_id, distance_meters);

-- --------------------------------------------------------------------------
-- 3.9  rooms
-- --------------------------------------------------------------------------
CREATE TABLE rooms (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id     UUID          NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  name            TEXT          NOT NULL,
  slug            TEXT          NOT NULL,
  type            room_type     NOT NULL DEFAULT 'single',
  description     TEXT,
  size_sqm        NUMERIC(6,2),
  max_occupants   INT           NOT NULL DEFAULT 1,
  price_monthly   BIGINT        NOT NULL, -- in IDR
  deposit_amount  BIGINT        NOT NULL DEFAULT 0,
  bed_type        TEXT,
  bathroom_type   bathroom_type NOT NULL DEFAULT 'luar',
  is_furnished    BOOLEAN       NOT NULL DEFAULT FALSE,
  is_available    BOOLEAN       NOT NULL DEFAULT TRUE,
  min_stay_months INT           NOT NULL DEFAULT 1,
  created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  UNIQUE(property_id, slug)
);

-- Room search indexes
CREATE INDEX idx_rooms_property_id ON rooms(property_id);
CREATE INDEX idx_rooms_is_available ON rooms(is_available);
CREATE INDEX idx_rooms_price_monthly ON rooms(price_monthly);
CREATE INDEX idx_rooms_search ON rooms(property_id, is_available, price_monthly);

-- --------------------------------------------------------------------------
-- 3.10 room_images
-- --------------------------------------------------------------------------
CREATE TABLE room_images (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id       UUID    NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  url           TEXT    NOT NULL,
  alt_text      TEXT,
  display_order INT     NOT NULL DEFAULT 0,
  is_cover      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_room_images_room_id ON room_images(room_id);

-- --------------------------------------------------------------------------
-- 3.11 amenities
-- --------------------------------------------------------------------------
CREATE TABLE amenities (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name      TEXT             NOT NULL,
  icon      TEXT,
  category  amenity_category NOT NULL,
  is_active BOOLEAN          NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_amenities_category ON amenities(category);
CREATE INDEX idx_amenities_is_active ON amenities(is_active);

-- --------------------------------------------------------------------------
-- 3.12 property_amenities
-- --------------------------------------------------------------------------
CREATE TABLE property_amenities (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  amenity_id  UUID NOT NULL REFERENCES amenities(id) ON DELETE CASCADE,
  notes       TEXT,
  UNIQUE(property_id, amenity_id)
);

CREATE INDEX idx_property_amenities_property_id ON property_amenities(property_id);
CREATE INDEX idx_property_amenities_amenity_id ON property_amenities(amenity_id);

-- --------------------------------------------------------------------------
-- 3.13 room_amenities
-- --------------------------------------------------------------------------
CREATE TABLE room_amenities (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id   UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  amenity_id UUID NOT NULL REFERENCES amenities(id) ON DELETE CASCADE,
  notes     TEXT,
  UNIQUE(room_id, amenity_id)
);

CREATE INDEX idx_room_amenities_room_id ON room_amenities(room_id);
CREATE INDEX idx_room_amenities_amenity_id ON room_amenities(amenity_id);

-- --------------------------------------------------------------------------
-- 3.14 room_availability
-- --------------------------------------------------------------------------
CREATE TABLE room_availability (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id      UUID    NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  start_date   DATE    NOT NULL,
  end_date     DATE,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  reason       TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_room_availability_room_id ON room_availability(room_id);
CREATE INDEX idx_room_availability_dates ON room_availability(room_id, start_date, end_date);

-- --------------------------------------------------------------------------
-- 3.15 bookings
-- --------------------------------------------------------------------------
CREATE TABLE bookings (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_ref           TEXT UNIQUE,  -- auto-generated via trigger
  renter_id             UUID           NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  room_id               UUID           NOT NULL REFERENCES rooms(id) ON DELETE RESTRICT,
  property_id           UUID           NOT NULL REFERENCES properties(id) ON DELETE RESTRICT,
  owner_id              UUID           NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  check_in_date         DATE           NOT NULL,
  check_out_date        DATE,
  duration_months       INT            NOT NULL DEFAULT 1,
  status                booking_status NOT NULL DEFAULT 'draft',
  monthly_price_snapshot BIGINT        NOT NULL, -- snapshot of room price at booking time
  deposit_snapshot      BIGINT         NOT NULL DEFAULT 0,
  platform_fee          BIGINT         NOT NULL DEFAULT 0,
  total_amount          BIGINT         NOT NULL,
  notes                 TEXT,
  created_at            TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

-- Booking query indexes
CREATE INDEX idx_bookings_renter_id ON bookings(renter_id);
CREATE INDEX idx_bookings_owner_id ON bookings(owner_id);
CREATE INDEX idx_bookings_room_id ON bookings(room_id);
CREATE INDEX idx_bookings_property_id ON bookings(property_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_booking_ref ON bookings(booking_ref);
CREATE INDEX idx_bookings_renter_status ON bookings(renter_id, status);
CREATE INDEX idx_bookings_owner_status ON bookings(owner_id, status);

-- --------------------------------------------------------------------------
-- 3.16 booking_status_history
-- --------------------------------------------------------------------------
CREATE TABLE booking_status_history (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id  UUID           NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  old_status  booking_status,
  new_status  booking_status NOT NULL,
  changed_by  UUID           NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  reason      TEXT,
  created_at  TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_booking_status_history_booking_id ON booking_status_history(booking_id);
CREATE INDEX idx_booking_status_history_changed_by ON booking_status_history(changed_by);

-- --------------------------------------------------------------------------
-- 3.17 payments
-- --------------------------------------------------------------------------
CREATE TABLE payments (
  id                     UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id             UUID           NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
  payment_ref            TEXT           NOT NULL UNIQUE,
  gateway                payment_gateway NOT NULL,
  gateway_transaction_id TEXT,
  amount                 BIGINT         NOT NULL,
  payment_method         TEXT,
  status                 payment_status NOT NULL DEFAULT 'pending',
  paid_at                TIMESTAMPTZ,
  expires_at             TIMESTAMPTZ,
  gateway_response       JSONB,
  created_at             TIMESTAMPTZ    NOT NULL DEFAULT NOW(),
  updated_at             TIMESTAMPTZ    NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_payment_ref ON payments(payment_ref);
CREATE INDEX idx_payments_gateway ON payments(gateway);

-- --------------------------------------------------------------------------
-- 3.18 refund_requests
-- --------------------------------------------------------------------------
CREATE TABLE refund_requests (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  payment_id    UUID          NOT NULL REFERENCES payments(id) ON DELETE RESTRICT,
  booking_id    UUID          NOT NULL REFERENCES bookings(id) ON DELETE RESTRICT,
  requested_by  UUID          NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  amount        BIGINT        NOT NULL,
  reason        TEXT          NOT NULL,
  status        refund_status NOT NULL DEFAULT 'pending',
  admin_notes   TEXT,
  processed_at  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_refund_requests_payment_id ON refund_requests(payment_id);
CREATE INDEX idx_refund_requests_booking_id ON refund_requests(booking_id);
CREATE INDEX idx_refund_requests_status ON refund_requests(status);

-- --------------------------------------------------------------------------
-- 3.19 conversations
-- --------------------------------------------------------------------------
CREATE TABLE conversations (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
  booking_id  UUID REFERENCES bookings(id) ON DELETE SET NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_conversations_property_id ON conversations(property_id);
CREATE INDEX idx_conversations_booking_id ON conversations(booking_id);

-- --------------------------------------------------------------------------
-- 3.20 conversation_participants
-- --------------------------------------------------------------------------
CREATE TABLE conversation_participants (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID        NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  user_id         UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_read_at    TIMESTAMPTZ,
  UNIQUE(conversation_id, user_id)
);

CREATE INDEX idx_conversation_participants_conversation_id ON conversation_participants(conversation_id);
CREATE INDEX idx_conversation_participants_user_id ON conversation_participants(user_id);

-- --------------------------------------------------------------------------
-- 3.21 messages
-- --------------------------------------------------------------------------
CREATE TABLE messages (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID    NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id       UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content         TEXT    NOT NULL,
  is_read         BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_conversation_created ON messages(conversation_id, created_at);

-- --------------------------------------------------------------------------
-- 3.22 favorites
-- --------------------------------------------------------------------------
CREATE TABLE favorites (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, property_id)
);

CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_property_id ON favorites(property_id);

-- --------------------------------------------------------------------------
-- 3.23 reviews
-- --------------------------------------------------------------------------
CREATE TABLE reviews (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id       UUID    NOT NULL UNIQUE REFERENCES bookings(id) ON DELETE RESTRICT,
  reviewer_id      UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  property_id      UUID    NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  rating           INT     NOT NULL CHECK (rating >= 1 AND rating <= 5),
  content          TEXT,
  is_verified_stay BOOLEAN NOT NULL DEFAULT FALSE,
  is_visible       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reviews_property_id ON reviews(property_id);
CREATE INDEX idx_reviews_reviewer_id ON reviews(reviewer_id);
CREATE INDEX idx_reviews_booking_id ON reviews(booking_id);
CREATE INDEX idx_reviews_visible ON reviews(property_id, is_visible, rating);

-- --------------------------------------------------------------------------
-- 3.24 reports
-- --------------------------------------------------------------------------
CREATE TABLE reports (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id  UUID               NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_type  report_target_type NOT NULL,
  target_id    UUID               NOT NULL,
  reason       TEXT               NOT NULL,
  description  TEXT,
  status       report_status      NOT NULL DEFAULT 'pending',
  admin_notes  TEXT,
  resolved_by  UUID               REFERENCES users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ        NOT NULL DEFAULT NOW(),
  resolved_at  TIMESTAMPTZ
);

CREATE INDEX idx_reports_reporter_id ON reports(reporter_id);
CREATE INDEX idx_reports_target ON reports(target_type, target_id);
CREATE INDEX idx_reports_status ON reports(status);

-- --------------------------------------------------------------------------
-- 3.25 notifications
-- --------------------------------------------------------------------------
CREATE TABLE notifications (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID    NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type       TEXT    NOT NULL,
  title      TEXT    NOT NULL,
  content    TEXT,
  data       JSONB,
  is_read    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id, is_read);
CREATE INDEX idx_notifications_created ON notifications(created_at);

-- --------------------------------------------------------------------------
-- 3.26 admin_audit_logs
-- --------------------------------------------------------------------------
CREATE TABLE admin_audit_logs (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id    UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  action      TEXT NOT NULL,
  target_type TEXT,
  target_id   UUID,
  details     JSONB,
  ip_address  INET,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_admin_audit_logs_admin_id ON admin_audit_logs(admin_id);
CREATE INDEX idx_admin_audit_logs_action ON admin_audit_logs(action);
CREATE INDEX idx_admin_audit_logs_target ON admin_audit_logs(target_type, target_id);
CREATE INDEX idx_admin_audit_logs_created ON admin_audit_logs(created_at);

-- --------------------------------------------------------------------------
-- 3.27 platform_settings
-- --------------------------------------------------------------------------
CREATE TABLE platform_settings (
  key        TEXT PRIMARY KEY,
  value      JSONB       NOT NULL DEFAULT '{}',
  updated_by UUID        REFERENCES users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==========================================================================
-- 4. TRIGGERS
-- ==========================================================================

-- Auto-update updated_at on all tables that have it
CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_universities_updated_at
  BEFORE UPDATE ON universities
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_campuses_updated_at
  BEFORE UPDATE ON campuses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_renter_profiles_updated_at
  BEFORE UPDATE ON renter_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_owner_profiles_updated_at
  BEFORE UPDATE ON owner_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_rooms_updated_at
  BEFORE UPDATE ON rooms
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_conversations_updated_at
  BEFORE UPDATE ON conversations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_platform_settings_updated_at
  BEFORE UPDATE ON platform_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-generate booking_ref on insert
CREATE TRIGGER trg_bookings_generate_ref
  BEFORE INSERT ON bookings
  FOR EACH ROW EXECUTE FUNCTION generate_booking_ref();

-- ==========================================================================
-- 5. ROW LEVEL SECURITY (RLS)
-- ==========================================================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE renter_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE owner_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE campuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_campuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE room_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE refund_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversation_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_settings ENABLE ROW LEVEL SECURITY;

-- --------------------------------------------------------------------------
-- 5.1  users policies
-- --------------------------------------------------------------------------
CREATE POLICY "Users can view their own profile"
  ON users FOR SELECT
  USING (id = auth.uid());

CREATE POLICY "Users can view other active users basic info"
  ON users FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

CREATE POLICY "Users can insert their own profile"
  ON users FOR INSERT
  WITH CHECK (id = auth.uid());

CREATE POLICY "Admins can manage all users"
  ON users FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.2  renter_profiles policies
-- --------------------------------------------------------------------------
CREATE POLICY "Renters can view their own profile"
  ON renter_profiles FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Renters can update their own profile"
  ON renter_profiles FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Renters can insert their own profile"
  ON renter_profiles FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can manage all renter profiles"
  ON renter_profiles FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.3  owner_profiles policies
-- --------------------------------------------------------------------------
CREATE POLICY "Owners can view their own profile"
  ON owner_profiles FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Owners can update their own profile"
  ON owner_profiles FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Owners can insert their own profile"
  ON owner_profiles FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can manage all owner profiles"
  ON owner_profiles FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.4  universities & campuses policies (public read)
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view active universities"
  ON universities FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Admins can manage universities"
  ON universities FOR ALL
  USING (is_admin());

CREATE POLICY "Anyone can view campuses"
  ON campuses FOR SELECT
  USING (TRUE);

CREATE POLICY "Admins can manage campuses"
  ON campuses FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.5  properties policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view published properties"
  ON properties FOR SELECT
  USING (status = 'published');

CREATE POLICY "Owners can view their own properties"
  ON properties FOR SELECT
  USING (owner_id = auth.uid());

CREATE POLICY "Owners can insert their own properties"
  ON properties FOR INSERT
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Owners can update their own properties"
  ON properties FOR UPDATE
  USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Owners can delete their own properties"
  ON properties FOR DELETE
  USING (owner_id = auth.uid());

CREATE POLICY "Admins can manage all properties"
  ON properties FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.6  property_images policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view images of published properties"
  ON property_images FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM properties
      WHERE id = property_images.property_id
        AND (status = 'published' OR owner_id = auth.uid())
    )
  );

CREATE POLICY "Owners can manage their property images"
  ON property_images FOR ALL
  USING (is_property_owner(property_id));

CREATE POLICY "Admins can manage all property images"
  ON property_images FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.7  property_campuses policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view property campus distances"
  ON property_campuses FOR SELECT
  USING (TRUE);

CREATE POLICY "Owners can manage their property campus links"
  ON property_campuses FOR ALL
  USING (is_property_owner(property_id));

CREATE POLICY "Admins can manage all property campus links"
  ON property_campuses FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.8  rooms policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view rooms of published properties"
  ON rooms FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM properties
      WHERE id = rooms.property_id
        AND (status = 'published' OR owner_id = auth.uid())
    )
  );

CREATE POLICY "Owners can insert rooms for their properties"
  ON rooms FOR INSERT
  WITH CHECK (is_property_owner(property_id));

CREATE POLICY "Owners can update rooms for their properties"
  ON rooms FOR UPDATE
  USING (is_property_owner(property_id))
  WITH CHECK (is_property_owner(property_id));

CREATE POLICY "Owners can delete rooms for their properties"
  ON rooms FOR DELETE
  USING (is_property_owner(property_id));

CREATE POLICY "Admins can manage all rooms"
  ON rooms FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.9  room_images policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view room images of published properties"
  ON room_images FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM rooms r
      JOIN properties p ON p.id = r.property_id
      WHERE r.id = room_images.room_id
        AND (p.status = 'published' OR p.owner_id = auth.uid())
    )
  );

CREATE POLICY "Owners can manage their room images"
  ON room_images FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM rooms r
      JOIN properties p ON p.id = r.property_id
      WHERE r.id = room_images.room_id
        AND p.owner_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all room images"
  ON room_images FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.10 amenities policies (public read)
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view active amenities"
  ON amenities FOR SELECT
  USING (is_active = TRUE);

CREATE POLICY "Admins can manage amenities"
  ON amenities FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.11 property_amenities policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view property amenities"
  ON property_amenities FOR SELECT
  USING (TRUE);

CREATE POLICY "Owners can manage their property amenities"
  ON property_amenities FOR ALL
  USING (is_property_owner(property_id));

CREATE POLICY "Admins can manage all property amenities"
  ON property_amenities FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.12 room_amenities policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view room amenities"
  ON room_amenities FOR SELECT
  USING (TRUE);

CREATE POLICY "Owners can manage their room amenities"
  ON room_amenities FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM rooms r
      JOIN properties p ON p.id = r.property_id
      WHERE r.id = room_amenities.room_id
        AND p.owner_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all room amenities"
  ON room_amenities FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.13 room_availability policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view room availability"
  ON room_availability FOR SELECT
  USING (TRUE);

CREATE POLICY "Owners can manage room availability"
  ON room_availability FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM rooms r
      JOIN properties p ON p.id = r.property_id
      WHERE r.id = room_availability.room_id
        AND p.owner_id = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all room availability"
  ON room_availability FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.14 bookings policies
-- --------------------------------------------------------------------------
CREATE POLICY "Renters can view their own bookings"
  ON bookings FOR SELECT
  USING (renter_id = auth.uid());

CREATE POLICY "Owners can view bookings for their properties"
  ON bookings FOR SELECT
  USING (owner_id = auth.uid());

CREATE POLICY "Renters can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (renter_id = auth.uid());

CREATE POLICY "Renters can update their own bookings"
  ON bookings FOR UPDATE
  USING (renter_id = auth.uid())
  WITH CHECK (renter_id = auth.uid());

CREATE POLICY "Owners can update bookings for their properties"
  ON bookings FOR UPDATE
  USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Admins can manage all bookings"
  ON bookings FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.15 booking_status_history policies
-- --------------------------------------------------------------------------
CREATE POLICY "Users can view history for their bookings"
  ON booking_status_history FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.id = booking_status_history.booking_id
        AND (b.renter_id = auth.uid() OR b.owner_id = auth.uid())
    )
  );

CREATE POLICY "System can insert booking status history"
  ON booking_status_history FOR INSERT
  WITH CHECK (changed_by = auth.uid());

CREATE POLICY "Admins can manage all booking status history"
  ON booking_status_history FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.16 payments policies
-- --------------------------------------------------------------------------
CREATE POLICY "Users can view payments for their bookings"
  ON payments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.id = payments.booking_id
        AND (b.renter_id = auth.uid() OR b.owner_id = auth.uid())
    )
  );

CREATE POLICY "Admins can manage all payments"
  ON payments FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.17 refund_requests policies
-- --------------------------------------------------------------------------
CREATE POLICY "Users can view their refund requests"
  ON refund_requests FOR SELECT
  USING (requested_by = auth.uid());

CREATE POLICY "Users can create refund requests"
  ON refund_requests FOR INSERT
  WITH CHECK (requested_by = auth.uid());

CREATE POLICY "Admins can manage all refund requests"
  ON refund_requests FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.18 conversations policies
-- --------------------------------------------------------------------------
CREATE POLICY "Participants can view their conversations"
  ON conversations FOR SELECT
  USING (is_conversation_participant(id));

CREATE POLICY "Authenticated users can create conversations"
  ON conversations FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Admins can manage all conversations"
  ON conversations FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.19 conversation_participants policies
-- --------------------------------------------------------------------------
CREATE POLICY "Participants can view conversation members"
  ON conversation_participants FOR SELECT
  USING (is_conversation_participant(conversation_id));

CREATE POLICY "Users can join conversations"
  ON conversation_participants FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can manage all conversation participants"
  ON conversation_participants FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.20 messages policies
-- --------------------------------------------------------------------------
CREATE POLICY "Participants can view messages"
  ON messages FOR SELECT
  USING (is_conversation_participant(conversation_id));

CREATE POLICY "Participants can send messages"
  ON messages FOR INSERT
  WITH CHECK (
    sender_id = auth.uid()
    AND is_conversation_participant(conversation_id)
  );

CREATE POLICY "Admins can manage all messages"
  ON messages FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.21 favorites policies
-- --------------------------------------------------------------------------
CREATE POLICY "Users can view their own favorites"
  ON favorites FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can add favorites"
  ON favorites FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can remove their own favorites"
  ON favorites FOR DELETE
  USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all favorites"
  ON favorites FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.22 reviews policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can view visible reviews"
  ON reviews FOR SELECT
  USING (is_visible = TRUE);

CREATE POLICY "Reviewers can view their own reviews"
  ON reviews FOR SELECT
  USING (reviewer_id = auth.uid());

CREATE POLICY "Verified-stay bookers can create reviews"
  ON reviews FOR INSERT
  WITH CHECK (
    reviewer_id = auth.uid()
    AND EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.id = reviews.booking_id
        AND b.renter_id = auth.uid()
        AND b.status IN ('completed', 'confirmed')
    )
  );

CREATE POLICY "Reviewers can update their own reviews"
  ON reviews FOR UPDATE
  USING (reviewer_id = auth.uid())
  WITH CHECK (reviewer_id = auth.uid());

CREATE POLICY "Admins can manage all reviews"
  ON reviews FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.23 reports policies
-- --------------------------------------------------------------------------
CREATE POLICY "Users can view their own reports"
  ON reports FOR SELECT
  USING (reporter_id = auth.uid());

CREATE POLICY "Users can create reports"
  ON reports FOR INSERT
  WITH CHECK (reporter_id = auth.uid());

CREATE POLICY "Admins can manage all reports"
  ON reports FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.24 notifications policies
-- --------------------------------------------------------------------------
CREATE POLICY "Users can view their own notifications"
  ON notifications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can update their own notifications"
  ON notifications FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can manage all notifications"
  ON notifications FOR ALL
  USING (is_admin());

-- --------------------------------------------------------------------------
-- 5.25 admin_audit_logs policies
-- --------------------------------------------------------------------------
CREATE POLICY "Admins can view audit logs"
  ON admin_audit_logs FOR SELECT
  USING (is_admin());

CREATE POLICY "Admins can insert audit logs"
  ON admin_audit_logs FOR INSERT
  WITH CHECK (is_admin());

-- --------------------------------------------------------------------------
-- 5.26 platform_settings policies
-- --------------------------------------------------------------------------
CREATE POLICY "Anyone can read platform settings"
  ON platform_settings FOR SELECT
  USING (TRUE);

CREATE POLICY "Admins can manage platform settings"
  ON platform_settings FOR ALL
  USING (is_admin());

-- ==========================================================================
-- 6. COMMENTS (documentation)
-- ==========================================================================

COMMENT ON TABLE users IS 'Extends auth.users with application-specific profile data';
COMMENT ON TABLE renter_profiles IS 'Additional profile info for students/renters';
COMMENT ON TABLE owner_profiles IS 'Additional profile info for property owners with KYC fields';
COMMENT ON TABLE universities IS 'Universities in Medan and surrounding areas';
COMMENT ON TABLE campuses IS 'Individual campus locations for each university';
COMMENT ON TABLE properties IS 'Kost, apartment, and other rental property listings';
COMMENT ON TABLE property_images IS 'Photo gallery for properties';
COMMENT ON TABLE property_campuses IS 'Junction table linking properties to nearby campuses with distance';
COMMENT ON TABLE rooms IS 'Individual rooms/units within a property';
COMMENT ON TABLE room_images IS 'Photo gallery for rooms';
COMMENT ON TABLE amenities IS 'Master list of amenities (AC, WiFi, parking, etc.)';
COMMENT ON TABLE property_amenities IS 'Amenities available at property level';
COMMENT ON TABLE room_amenities IS 'Amenities available at room level';
COMMENT ON TABLE room_availability IS 'Availability calendar for rooms';
COMMENT ON TABLE bookings IS 'Booking records with price snapshots and status tracking';
COMMENT ON TABLE booking_status_history IS 'Audit trail for booking status changes';
COMMENT ON TABLE payments IS 'Payment transactions via Midtrans/Xendit/manual';
COMMENT ON TABLE refund_requests IS 'Refund request tracking';
COMMENT ON TABLE conversations IS 'Chat conversations between renters and owners';
COMMENT ON TABLE conversation_participants IS 'Users participating in a conversation';
COMMENT ON TABLE messages IS 'Individual chat messages';
COMMENT ON TABLE favorites IS 'User-saved/bookmarked properties';
COMMENT ON TABLE reviews IS 'Property reviews from verified stays';
COMMENT ON TABLE reports IS 'User-submitted reports for moderation';
COMMENT ON TABLE notifications IS 'In-app notifications for users';
COMMENT ON TABLE admin_audit_logs IS 'Audit trail for admin actions';
COMMENT ON TABLE platform_settings IS 'Key-value store for platform configuration';

COMMENT ON FUNCTION calculate_distance_meters IS 'Haversine formula to calculate distance in meters between two geographic coordinates';
COMMENT ON FUNCTION generate_booking_ref IS 'Auto-generates unique booking reference in format MP-XXXXXX';
COMMENT ON FUNCTION update_updated_at_column IS 'Trigger function to auto-set updated_at to NOW()';
COMMENT ON FUNCTION is_admin IS 'Helper to check if current auth user has admin role';
COMMENT ON FUNCTION is_property_owner IS 'Helper to check if current auth user owns a given property';
COMMENT ON FUNCTION is_conversation_participant IS 'Helper to check if current auth user is in a conversation';
