CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role VARCHAR(10) DEFAULT 'fan'
        CHECK (role IN ('fan', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE matches (
    id VARCHAR(50) PRIMARY KEY,
    team1 VARCHAR(100) NOT NULL,
    team2 VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'live',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE balls (
    id SERIAL PRIMARY KEY,
    match_id VARCHAR(50) REFERENCES matches(id),
    seq INTEGER NOT NULL,
    innings INTEGER NOT NULL,
    over_number INTEGER NOT NULL,
    ball_number INTEGER NOT NULL,
    runs INTEGER NOT NULL DEFAULT 0,
    extras INTEGER NOT NULL DEFAULT 0,
    is_legal BOOLEAN DEFAULT TRUE,
    wicket BOOLEAN DEFAULT FALSE,
    commentary TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(match_id, seq)
);

CREATE TABLE predictions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    match_id VARCHAR(50) REFERENCES matches(id),
    innings INTEGER NOT NULL,
    over_number INTEGER NOT NULL,
    bucket VARCHAR(10) NOT NULL
        CHECK (bucket IN ('0-5', '6-10', '11+')),
    points INTEGER DEFAULT 0,
    UNIQUE(user_id, match_id, innings, over_number)
);

CREATE TABLE chat_messages (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    match_id VARCHAR(50) REFERENCES matches(id),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_balls_match_seq
ON balls(match_id, seq);

CREATE INDEX idx_predictions_match
ON predictions(match_id);

CREATE INDEX idx_chat_match
ON chat_messages(match_id);
