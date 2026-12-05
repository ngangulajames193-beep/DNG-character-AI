
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json({limit:'15mb'}));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('/api/health', (_req,res)=>res.json({ok:true, app:'DNG CHARACTER AI',version:'3.0.0'}));
app.post('/api/projects', (req,res)=>{
  const p=req.body||{};
  if(!p.name) return res.status(400).json({error:'Le nom du projet est obligatoire.'});
  res.status(201).json({id:'local-'+Date.now(),name:p.name,message:'Projet de démonstration reçu. Configure une base de données pour le stockage permanent.'});
});
app.listen(PORT,()=>console.log(`DNG CHARACTER AI prêt sur http://localhost:${PORT}`));
