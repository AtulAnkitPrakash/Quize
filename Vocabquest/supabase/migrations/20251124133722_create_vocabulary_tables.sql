/*
  # Create Vocabulary Quiz System

  1. New Tables
    - `words`
      - `id` (uuid, primary key)
      - `word` (text) - The vocabulary word
      - `meaning` (text) - English definition
      - `hindi` (text) - Hindi translation
      - `quiz_number` (integer) - Quiz number (1-10)
      - `word_number` (integer) - Word number within quiz (1-50)
      - `created_at` (timestamptz)
    
    - `user_progress`
      - `id` (uuid, primary key)
      - `quiz_number` (integer) - Which quiz (1-10)
      - `completed` (boolean) - Whether quiz is completed
      - `score` (integer) - Score achieved
      - `total_questions` (integer) - Total questions in quiz
      - `completed_at` (timestamptz)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public read access for words (educational content)
    - User progress is stored locally (no auth required for MVP)
*/

CREATE TABLE IF NOT EXISTS words (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  word text NOT NULL,
  meaning text NOT NULL,
  hindi text NOT NULL,
  quiz_number integer NOT NULL CHECK (quiz_number >= 1 AND quiz_number <= 10),
  word_number integer NOT NULL CHECK (word_number >= 1 AND word_number <= 50),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_number integer NOT NULL CHECK (quiz_number >= 1 AND quiz_number <= 10),
  completed boolean DEFAULT false,
  score integer DEFAULT 0,
  total_questions integer DEFAULT 50,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE words ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Words are viewable by everyone"
  ON words FOR SELECT
  TO public
  USING (true);

CREATE POLICY "User progress is viewable by everyone"
  ON user_progress FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert progress"
  ON user_progress FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update progress"
  ON user_progress FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_words_quiz_number ON words(quiz_number);
CREATE INDEX IF NOT EXISTS idx_user_progress_quiz_number ON user_progress(quiz_number);
