/*
  # Create journeys table for persistent journey tracking

  1. New Tables
    - `journeys`
      - `id` (uuid, primary key)
      - `journey_id` (text) - The identifier for the journey type
      - `name` (text) - Journey name
      - `description` (text) - Journey description
      - `time_horizon` (text) - Expected time horizon
      - `status` (text) - Current status: on-track, off-track, blocked, monitoring
      - `progress` (integer) - Progress percentage
      - `activated_features` (jsonb) - Array of activated features
      - `key_indicators` (jsonb) - Array of key indicator objects
      - `next_action` (text) - Next recommended action
      - `next_milestone` (text) - Next milestone target
      - `blocking_reason` (text, nullable) - Reason if blocked
      - `last_check` (timestamptz, nullable) - Last check timestamp
      - `is_active` (boolean) - Whether this is the currently active journey
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `journeys` table
    - Add policy for public access (demo mode - all users can read/write)
*/

CREATE TABLE IF NOT EXISTS journeys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  journey_id text NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  time_horizon text NOT NULL,
  status text NOT NULL DEFAULT 'on-track',
  progress integer NOT NULL DEFAULT 0,
  activated_features jsonb NOT NULL DEFAULT '[]'::jsonb,
  key_indicators jsonb NOT NULL DEFAULT '[]'::jsonb,
  next_action text NOT NULL,
  next_milestone text,
  blocking_reason text,
  last_check timestamptz,
  is_active boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE journeys ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to journeys"
  ON journeys
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert access to journeys"
  ON journeys
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update access to journeys"
  ON journeys
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access to journeys"
  ON journeys
  FOR DELETE
  TO public
  USING (true);