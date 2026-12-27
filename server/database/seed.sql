INSERT INTO matches (id, team1, team2, status)
VALUES ('demo', 'India', 'Australia', 'live')
ON CONFLICT (id) DO NOTHING;
