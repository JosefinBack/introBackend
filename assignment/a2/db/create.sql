DROP TABLE IF EXISTS mission;
DROP TABLE IF EXISTS agent;

CREATE TABLE agent (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(30) NOT NULL, 
    password VARCHAR(30) NOT NULL
);

CREATE TABLE mission (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codename VARCHAR(30) NOT NULL,
    location VARCHAR(30) DEFAULT '',
    danger INT NOT NULL CHECK (danger BETWEEN 1 AND 5),
    briefing VARCHAR(200) DEFAULT '',
    agent_id INT NOT NULL,

    FOREIGN KEY (agent_id) REFERENCES agent (id)
);


INSERT INTO agent (id, username, password) VALUES 
    (1, 'alice', 'alice-password'),
    (2, 'bob', 'bob-password');

INSERT INTO mission (id, codename, location, danger, briefing, agent_id) VALUES 
    (1, 'Silent Raven', 'London', 3, 'Investigate the disappearance of a classified document', 1),
    (2, 'Golden Shadow', 'Paris', 2, 'Identify a mysterious contact at an art exhibition', 1),
    (3, 'Midnight Falcon', 'Tokyo', 5, 'Recover missing intelligence before an international summit', 2),
    (4, 'Frozen Echo', 'Reykjavik', 4, 'Investigate unusual signals from an abandoned research station', 2);