-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) UNIQUE NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  address TEXT,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

-- Insert the schools you specified
INSERT INTO schools (name, code) VALUES 
('Vedham Tapovan', 'VT'),
('Vedham School of Excellence', 'VSE'),
('Rabindra High School', 'RHS'),
('Vaagdevi Vidyanikethan', 'VV'),
('Sri Prathibha High School', 'SPHS'),
('St Xavier''s High School', 'SXHS'),
('Vasavi World School', 'VWS')
ON CONFLICT (name) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;

-- Create policy for public access
CREATE POLICY "Allow all operations on schools" ON schools FOR ALL USING (true);

-- Update students table to reference schools (optional foreign key)
-- ALTER TABLE students ADD COLUMN school_id INTEGER REFERENCES schools(id);
