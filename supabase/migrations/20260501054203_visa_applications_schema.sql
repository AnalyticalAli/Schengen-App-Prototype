/*
  # Visa Applications Schema

  ## Overview
  Creates the complete schema for the Visa Application platform supporting:
  - Single country visa applications
  - Multi-country Schengen visa applications
  - Travelers, appointments, and payment records

  ## Tables
  1. `visa_applications` - Core application record (single or schengen)
  2. `application_travelers` - Travelers linked to an application
  3. `schengen_countries` - Countries added to a Schengen trip
  4. `appointments` - Consulate appointment bookings

  ## Security
  - RLS enabled on all tables
  - Authenticated users can only access their own data
*/

-- Visa applications
CREATE TABLE IF NOT EXISTS visa_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL DEFAULT 'single', -- 'single' | 'schengen'
  status text NOT NULL DEFAULT 'draft', -- 'draft' | 'submitted' | 'paid'
  
  -- destination
  destination_country text,
  main_destination_country text, -- for schengen: embassy country
  
  -- personal info
  first_name text DEFAULT '',
  last_name text DEFAULT '',
  email text DEFAULT '',
  phone text DEFAULT '',
  nationality text DEFAULT '',
  passport_number text DEFAULT '',
  passport_expiry date,
  date_of_birth date,
  
  -- travel details
  travel_purpose text DEFAULT '',
  travel_start_date date,
  travel_end_date date,
  accommodation_name text DEFAULT '',
  accommodation_address text DEFAULT '',
  
  -- payment
  amount_paid numeric(10,2),
  payment_status text DEFAULT 'pending',
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE visa_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own applications"
  ON visa_applications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own applications"
  ON visa_applications FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own applications"
  ON visa_applications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Application travelers
CREATE TABLE IF NOT EXISTS application_travelers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid REFERENCES visa_applications(id) ON DELETE CASCADE,
  first_name text NOT NULL DEFAULT '',
  last_name text NOT NULL DEFAULT '',
  date_of_birth date,
  passport_number text DEFAULT '',
  nationality text DEFAULT '',
  is_primary boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE application_travelers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own travelers"
  ON application_travelers FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = application_travelers.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own travelers"
  ON application_travelers FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = application_travelers.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own travelers"
  ON application_travelers FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = application_travelers.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

-- Schengen countries for multi-country trips
CREATE TABLE IF NOT EXISTS schengen_countries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid REFERENCES visa_applications(id) ON DELETE CASCADE,
  country_code text NOT NULL,
  country_name text NOT NULL,
  start_date date,
  end_date date,
  nights integer DEFAULT 0,
  is_main_destination boolean DEFAULT false,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE schengen_countries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own schengen countries"
  ON schengen_countries FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = schengen_countries.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own schengen countries"
  ON schengen_countries FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = schengen_countries.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update own schengen countries"
  ON schengen_countries FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = schengen_countries.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own schengen countries"
  ON schengen_countries FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = schengen_countries.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

-- Appointments
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id uuid REFERENCES visa_applications(id) ON DELETE CASCADE,
  appointment_date date,
  appointment_time text,
  location text DEFAULT '',
  confirmation_code text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own appointments"
  ON appointments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = appointments.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own appointments"
  ON appointments FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM visa_applications
      WHERE visa_applications.id = appointments.application_id
      AND visa_applications.user_id = auth.uid()
    )
  );
