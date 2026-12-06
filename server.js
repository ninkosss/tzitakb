// Підключення вбудованого HTTP-модуля Node.js
const http = require('http');
// Підключення бібліотеки для роботи з PostgreSQL
const { Pool } = require('pg');
const pool = new Pool({
    host: 'database',
    port: 5432,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB
});
// Створення HTTP-сервера
const server = http.createServer(async (req, res) => {
    try {
        // Виконання SQL-запиту до PostgreSQL
        const result = await pool.query(`
            SELECT
                current_database() AS database,
                current_user AS username,
                version() AS version
        `);
        // Формування HTTP-відповіді
        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });
        res.end(JSON.stringify(result.rows[0], null, 2));
    } catch (error) {
        console.error('Database connection error:', error);
        res.writeHead(500, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        res.end('Database connection error');
    }
});
// Запуск HTTP-сервера
server.listen(3000, '0.0.0.0', () => {
    console.log('Server is running on port 3000');
});