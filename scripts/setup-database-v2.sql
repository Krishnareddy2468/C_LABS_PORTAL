-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  class VARCHAR(10) NOT NULL,
  school VARCHAR(255) NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

-- Create admins table
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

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

-- Create videos table
CREATE TABLE IF NOT EXISTS videos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  url TEXT NOT NULL,
  class VARCHAR(10) NOT NULL,
  duration VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INTEGER REFERENCES admins(id),
  is_active BOOLEAN DEFAULT true
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  target_class VARCHAR(10), -- 'all' for all classes, or specific class number
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INTEGER REFERENCES admins(id),
  is_active BOOLEAN DEFAULT true
);

-- Create student_activity table for tracking
CREATE TABLE IF NOT EXISTS student_activity (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES students(id),
  activity_type VARCHAR(50), -- 'login', 'video_watch', etc.
  activity_data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample admin (only if not exists)
INSERT INTO admins (username, password, name, email) 
SELECT 'admin', 'admin123', 'System Administrator', 'admin@clabs.com'
WHERE NOT EXISTS (SELECT 1 FROM admins WHERE username = 'admin');

-- Insert the schools (only if not exists)
INSERT INTO schools (name, code) 
SELECT * FROM (VALUES 
  ('Vedham Tapovan', 'VT'),
  ('Vedham School of Excellence', 'VSE'),
  ('Rabindra High School', 'RHS'),
  ('Vaagdevi Vidyanikethan', 'VV'),
  ('Sri Prathibha High School', 'SPHS'),
  ('St Xavier''s High School', 'SXHS'),
  ('Vasavi World School', 'VWS')
) AS v(name, code)
WHERE NOT EXISTS (SELECT 1 FROM schools WHERE schools.name = v.name);

-- Insert sample students (only if not exists)
INSERT INTO students (name, class, school, username, password) 
SELECT * FROM (VALUES 
  ('John Smith', '6', 'Vedham Tapovan', 'john_class6', 'pass123'),
  ('Sarah Johnson', '7', 'Vedham School of Excellence', 'sarah_class7', 'pass456'),
  ('Mike Wilson', '8', 'Rabindra High School', 'mike_class8', 'pass789'),
  ('Emma Davis', '6', 'Vaagdevi Vidyanikethan', 'emma_class6', 'pass321'),
  ('Alex Brown', '7', 'Sri Prathibha High School', 'alex_class7', 'pass654'),
  ('Lisa Chen', '8', 'St Xavier''s High School', 'lisa_class8', 'pass987')
) AS v(name, class, school, username, password)
WHERE NOT EXISTS (SELECT 1 FROM students WHERE students.username = v.username);

-- Insert sample videos (only if not exists)
INSERT INTO videos (title, description, url, class, duration, created_by) 
SELECT v.title, v.description, v.url, v.class, v.duration, a.id
FROM (VALUES 
  ('Introduction to Robotics', 'Learn the basics of robotics and automation', 'https://www.youtube.com/embed/O3XyDLbaUmU', '6', '15:30'),
  ('Basic Programming Concepts', 'Understanding variables, functions, and loops', 'https://www.youtube.com/embed/zOjov-2OZ0E', '6', '22:45'),
  ('Building Your First Robot', 'Step-by-step robot construction guide', 'https://www.youtube.com/embed/VXke6bFjLFc', '6', '35:20'),
  ('Advanced Robotics', 'Complex robot mechanisms and control systems', 'https://www.youtube.com/embed/fn3KWM1kuAw', '7', '28:15'),
  ('Sensor Integration', 'Working with various sensors and data collection', 'https://www.youtube.com/embed/rSQiOXMAKQc', '7', '31:40'),
  ('Programming Logic', 'Advanced programming concepts and algorithms', 'https://www.youtube.com/embed/8hly31xKli0', '7', '25:30'),
  ('AI and Machine Learning', 'Introduction to AI concepts in robotics', 'https://www.youtube.com/embed/aircAruvnKk', '8', '42:10'),
  ('Advanced Programming', 'Complex programming techniques and optimization', 'https://www.youtube.com/embed/8ext9G7xspg', '8', '38:25'),
  ('Robot Competition Prep', 'Preparing for robotics competitions', 'https://www.youtube.com/embed/QXjU9qTsYCc', '8', '45:15')
) AS v(title, description, url, class, duration)
CROSS JOIN (SELECT id FROM admins WHERE username = 'admin' LIMIT 1) AS a
WHERE NOT EXISTS (SELECT 1 FROM videos WHERE videos.title = v.title);

-- Insert sample notifications (only if not exists)
INSERT INTO notifications (title, message, target_class, created_by) 
SELECT v.title, v.message, v.target_class, a.id
FROM (VALUES 
  ('Workshop Tomorrow', 'Don''t forget about the robotics workshop tomorrow at 2 PM!', 'all'),
  ('New Video Uploaded', 'Check out the new lesson on sensor integration!', '7'),
  ('Competition Registration', 'Registration for the inter-school robotics competition is now open!', 'all'),
  ('Class 6 Special Session', 'Extra programming session this Friday for Class 6 students', '6')
) AS v(title, message, target_class)
CROSS JOIN (SELECT id FROM admins WHERE username = 'admin' LIMIT 1) AS a
WHERE NOT EXISTS (SELECT 1 FROM notifications WHERE notifications.title = v.title);

-- Enable Row Level Security (RLS)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE schools ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_activity ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (you can make these more restrictive later)
DROP POLICY IF EXISTS "Allow all operations on students" ON students;
CREATE POLICY "Allow all operations on students" ON students FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all operations on admins" ON admins;
CREATE POLICY "Allow all operations on admins" ON admins FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all operations on schools" ON schools;
CREATE POLICY "Allow all operations on schools" ON schools FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all operations on videos" ON videos;
CREATE POLICY "Allow all operations on videos" ON videos FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all operations on notifications" ON notifications;
CREATE POLICY "Allow all operations on notifications" ON notifications FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all operations on student_activity" ON student_activity;
CREATE POLICY "Allow all operations on student_activity" ON student_activity FOR ALL USING (true);
