
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

// Connect to the Neon PostgreSQL database
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export default pool;



