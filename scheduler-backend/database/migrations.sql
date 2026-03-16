CREATE TABLE appointments(


    id VARCHAR(36) PRIMARY KEY,

    title VARCHAR(255) NOT NULL,

    description TEXT,

    start_time DATETIME NOT NULL,

    end_time DATETIME NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_time_range (start_time, end_time)

);