const express = require('express');
const path = require('path');
const app = express();
//const cors = require('cors');

const commandRoutes = require('./routes/command') 
const clientRoutes = require('./routes/client')



//app.use(cors());

app.use(express.json())
app.use(express.urlencoded({extended : true}));

app.use('/api/v1/command',commandRoutes);
app.use('/api/v1/client',clientRoutes)
/* app.use(express.static(path.join(__dirname, 'public/browser')));
app.get('/{*splat}', (req, res, next) => {
    res.sendFile(path.join(__dirname, 'public/browser', 'index.html'));
    });  */

// 3) Handler d’erreur global
app.use((err, req, res, next) => {
    console.error(err);  // log détaillé pour debug
    res.status(err.status || 500).json({
        error: err.message || 'Erreur interne du serveur.' // on peut enrichir err.status si besoin
      });
  });


 




app.listen(3000,'0.0.0.0',console.log('serveur up on port 3600')) 
