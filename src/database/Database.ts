import * as SQLite from 'expo-sqlite';

const databaseName = 'kreeda_prerana.db';

export const initDatabase = async () => {
  const db = await SQLite.openDatabaseAsync(databaseName);

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    DROP TABLE IF EXISTS performance_records;
    DROP TABLE IF EXISTS attendance_records;
    DROP TABLE IF EXISTS achievements;
    DROP TABLE IF EXISTS students;
    DROP TABLE IF EXISTS teachers;

    CREATE TABLE IF NOT EXISTS teachers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullName TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      schoolName TEXT NOT NULL,
      schoolAddress TEXT NOT NULL,
      passwordHash TEXT NOT NULL,
      profileImageUri TEXT,
      createdAt INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullName TEXT NOT NULL,
      age INTEGER NOT NULL,
      gender TEXT NOT NULL,
      classGrade TEXT NOT NULL,
      semester TEXT,
      section TEXT NOT NULL,
      rollNumber TEXT NOT NULL,
      usn TEXT,
      college TEXT,
      primarySport TEXT NOT NULL,
      secondarySport TEXT,
      height REAL NOT NULL,
      weight REAL NOT NULL,
      bmi REAL NOT NULL,
      guardianName TEXT NOT NULL,
      guardianContact TEXT NOT NULL,
      address TEXT NOT NULL,
      medicalNotes TEXT,
      profileImageUri TEXT,
      createdByTeacherId INTEGER NOT NULL,
      createdAt INTEGER NOT NULL,
      FOREIGN KEY (createdByTeacherId) REFERENCES teachers (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS performance_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      studentId INTEGER NOT NULL,
      testType TEXT NOT NULL,
      value REAL NOT NULL,
      unit TEXT NOT NULL,
      attemptNumber INTEGER NOT NULL,
      date INTEGER NOT NULL,
      remarks TEXT,
      FOREIGN KEY (studentId) REFERENCES students (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS attendance_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      studentId INTEGER NOT NULL,
      date INTEGER NOT NULL,
      status TEXT NOT NULL,
      FOREIGN KEY (studentId) REFERENCES students (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      studentId INTEGER NOT NULL,
      title TEXT NOT NULL,
      level TEXT NOT NULL,
      date INTEGER NOT NULL,
      description TEXT,
      FOREIGN KEY (studentId) REFERENCES students (id) ON DELETE CASCADE
    );
  `);

  // Insert dummy teacher to satisfy foreign key
  await db.runAsync('INSERT OR IGNORE INTO teachers (id, fullName, email, phone, schoolName, schoolAddress, passwordHash, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [1, 'Demo Teacher', 'demo@school.com', '1234567890', 'Demo High School', '123 Main St', 'dummy', Date.now()]
  );

  // Insert Student 1
  await db.runAsync(
    `INSERT INTO students (id, fullName, age, gender, classGrade, section, rollNumber, primarySport, height, weight, bmi, guardianName, guardianContact, address, createdByTeacherId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [1, 'Rahul Dravid', 15, 'Male', '10th', 'A', '101', 'Cricket', 165, 55, 20.2, 'Sharad Dravid', '9876543210', 'Bengaluru', 1, Date.now()]
  );

  // Insert Student 2
  await db.runAsync(
    `INSERT INTO students (id, fullName, age, gender, classGrade, section, rollNumber, primarySport, height, weight, bmi, guardianName, guardianContact, address, createdByTeacherId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [2, 'P.V. Sindhu', 16, 'Female', '11th', 'B', '205', 'Badminton', 170, 60, 20.8, 'P.V. Ramana', '9876543211', 'Hyderabad', 1, Date.now()]
  );

  // Insert Student 3
  await db.runAsync(
    `INSERT INTO students (id, fullName, age, gender, classGrade, section, rollNumber, primarySport, height, weight, bmi, guardianName, guardianContact, address, createdByTeacherId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [3, 'Neeraj Chopra', 17, 'Male', '12th', 'A', '301', 'Javelin Throw', 182, 86, 26.0, 'Satish Kumar', '9876543212', 'Panipat', 1, Date.now()]
  );

  // Insert Student 4
  await db.runAsync(
    `INSERT INTO students (id, fullName, age, gender, classGrade, section, rollNumber, primarySport, height, weight, bmi, guardianName, guardianContact, address, createdByTeacherId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [4, 'Mary Kom', 15, 'Female', '10th', 'C', '108', 'Boxing', 158, 51, 20.4, 'Tonpa Kom', '9876543213', 'Imphal', 1, Date.now()]
  );

  // Insert Student 5
  await db.runAsync(
    `INSERT INTO students (id, fullName, age, gender, classGrade, section, rollNumber, primarySport, height, weight, bmi, guardianName, guardianContact, address, createdByTeacherId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [5, 'Sunil Chhetri', 16, 'Male', '11th', 'A', '210', 'Football', 170, 62, 21.5, 'K.B. Chhetri', '9876543214', 'Secunderabad', 1, Date.now()]
  );

  // Insert Student 6
  await db.runAsync(
    `INSERT INTO students (id, fullName, age, gender, classGrade, section, rollNumber, primarySport, height, weight, bmi, guardianName, guardianContact, address, createdByTeacherId, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [6, 'Virat Kohli', 15, 'Male', '10th', 'B', '118', 'Cricket', 175, 69, 22.5, 'Prem Kohli', '9876543215', 'Delhi', 1, Date.now()]
  );

  // Insert Performance records for Student 1
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [1, '100m Sprint', 13.5, 'sec', 1, Date.now() - 86400000 * 5]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [1, '100m Sprint', 12.8, 'sec', 2, Date.now() - 86400000 * 2]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [1, '100m Sprint', 12.5, 'sec', 3, Date.now()]);

  // Insert Performance records for Student 2
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [2, 'Vertical Jump', 45, 'cm', 1, Date.now() - 86400000 * 10]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [2, 'Vertical Jump', 50, 'cm', 2, Date.now() - 86400000 * 4]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [2, 'Vertical Jump', 55, 'cm', 3, Date.now()]);

  // Insert Performance records for Student 3
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [3, 'Javelin Throw', 75.5, 'm', 1, Date.now() - 86400000 * 15]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [3, 'Javelin Throw', 80.2, 'm', 2, Date.now() - 86400000 * 7]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [3, 'Javelin Throw', 87.5, 'm', 3, Date.now()]);

  // Insert Performance records for Student 4
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [4, 'Endurance (Beep Test)', 8.5, 'level', 1, Date.now() - 86400000 * 20]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [4, 'Endurance (Beep Test)', 10.0, 'level', 2, Date.now() - 86400000 * 10]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [4, 'Endurance (Beep Test)', 12.5, 'level', 3, Date.now()]);

  // Insert Performance records for Student 5
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [5, 'Agility (T-Test)', 11.2, 'sec', 1, Date.now() - 86400000 * 12]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [5, 'Agility (T-Test)', 10.5, 'sec', 2, Date.now() - 86400000 * 5]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [5, 'Agility (T-Test)', 9.8, 'sec', 3, Date.now()]);

  // Insert Performance records for Student 6
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [6, 'Push-ups (1 min)', 40, 'reps', 1, Date.now() - 86400000 * 14]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [6, 'Push-ups (1 min)', 55, 'reps', 2, Date.now() - 86400000 * 6]);
  await db.runAsync('INSERT INTO performance_records (studentId, testType, value, unit, attemptNumber, date) VALUES (?, ?, ?, ?, ?, ?)', [6, 'Push-ups (1 min)', 65, 'reps', 3, Date.now()]);

  return db;
};

export const getDb = async () => {
  return await SQLite.openDatabaseAsync(databaseName);
};
