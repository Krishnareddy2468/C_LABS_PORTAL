-- Create students table
CREATE TABLE students (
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
CREATE TABLE admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

-- Create videos table
CREATE TABLE videos (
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
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  target_class VARCHAR(10), -- 'all' for all classes, or specific class number
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INTEGER REFERENCES admins(id),
  is_active BOOLEAN DEFAULT true
);

-- Create student_activity table for tracking
CREATE TABLE student_activity (
  id SERIAL PRIMARY KEY,
  student_id INTEGER REFERENCES students(id),
  activity_type VARCHAR(50), -- 'login', 'video_watch', etc.
  activity_data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample admin
INSERT INTO admins (username, password, name, email) VALUES 
('admin', 'admin123', 'System Administrator', 'admin@clabs.com');

-- Insert sample students
INSERT INTO students (name, class, school, username, password) VALUES 
('John Smith', '6', 'Tech High School', 'john_class6', 'pass123'),
('Sarah Johnson', '7', 'Innovation Academy', 'sarah_class7', 'pass456'),
('Mike Wilson', '8', 'Future School', 'mike_class8', 'pass789'),
('Emma Davis', '6', 'Tech High School', 'emma_class6', 'pass321'),
('Alex Brown', '7', 'Innovation Academy', 'alex_class7', 'pass654'),
('Lisa Chen', '8', 'Future School', 'lisa_class8', 'pass987');

-- Insert sample videos
INSERT INTO videos (title, description, url, class, duration, created_by) VALUES 
('Introduction to Robotics', 'Learn the basics of robotics and automation', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '6', '15:30', 1),
('Basic Programming Concepts', 'Understanding variables, functions, and loops', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '6', '22:45', 1),
('Building Your First Robot', 'Step-by-step robot construction guide', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '6', '35:20', 1),
('Advanced Robotics', 'Complex robot mechanisms and control systems', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '7', '28:15', 1),
('Sensor Integration', 'Working with various sensors and data collection', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '7', '31:40', 1),
('Programming Logic', 'Advanced programming concepts and algorithms', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '7', '25:30', 1),
('AI and Machine Learning', 'Introduction to AI concepts in robotics', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '8', '42:10', 1),
('Advanced Programming', 'Complex programming techniques and optimization', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '8', '38:25', 1),
('Robot Competition Prep', 'Preparing for robotics competitions', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '8', '45:15', 1);

-- Insert sample notifications
INSERT INTO notifications (title, message, target_class, created_by) VALUES 
('Workshop Tomorrow', 'Don''t forget about the robotics workshop tomorrow at 2 PM!', 'all', 1),
('New Video Uploaded', 'Check out the new lesson on sensor integration!', '7', 1),
('Competition Registration', 'Registration for the inter-school robotics competition is now open!', 'all', 1),
('Class 6 Special Session', 'Extra programming session this Friday for Class 6 students', '6', 1);

-- Enable Row Level Security (RLS)
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_activity ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (you can make these more restrictive later)
CREATE POLICY "Allow all operations on students" ON students FOR ALL USING (true);
CREATE POLICY "Allow all operations on admins" ON admins FOR ALL USING (true);
CREATE POLICY "Allow all operations on videos" ON videos FOR ALL USING (true);
CREATE POLICY "Allow all operations on notifications" ON notifications FOR ALL USING (true);
CREATE POLICY "Allow all operations on student_activity" ON student_activity FOR ALL USING (true);
