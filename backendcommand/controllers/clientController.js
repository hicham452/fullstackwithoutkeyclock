
require('dotenv').config();
const { Pool } = require('pg');


module.exports = {

    getAllClient : async (req,res,next)=> {

        const pool = new Pool({
            connectionString: process.env.DATABASE_URL,
            // ssl: { rejectUnauthorized: false } // si tu utilises un service cloud qui exige SSL
          });

        const client = await pool.connect();

        try{

            const r = await client.query('SELECT id, nom, email FROM client ORDER BY id DESC');
            console.log(r.rows)
            res.json(r.rows);

        }catch(err){

            next(err);

        }finally{

            client.release(); // ✅ always return connection to the pool

        }

    },


}  


