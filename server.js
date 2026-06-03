const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
const app = express();
const port = 3000;
const path = require('path');
app.use(cors());
app.use(express.json());

app.get('/redirigir-a-php', (req, res) => {
  res.redirect('http://localhost/index.php'); // Asegúrate de tener PHP corriendo en localhost
});

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Ruta para la página principal
app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html');
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Configuración de MongoDB
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

app.use(cors());
app.use(express.json());

// Conectar a MongoDB
async function connectToMongoDB() {
  try {
    await client.connect();
    console.log('Conectado a MongoDB');
  } catch (error) {
    console.error('Error conectando a MongoDB:', error);
  }
}
connectToMongoDB();

// 1. Endpoint para creación limpia de base de datos
app.post('/api/create-database', async (req, res) => {
  try {
    const { db: dbName, collection: collectionName } = req.body;
    
    if (!dbName) {
      return res.status(400).send('Nombre de base de datos requerido');
    }

    const db = client.db(dbName);
    const colName = collectionName || 'default';

    // Verificar si la colección ya existe
    const collectionExists = (await db.listCollections({ name: colName }).toArray()).length > 0;

    if (!collectionExists) {
      // Crear colección estrictamente vacía
      await db.createCollection(colName, {
        changeStreamPreAndPostImages: { enabled: false },
        validator: { $jsonSchema: {} }
      });
    }

    res.json({ 
      success: true,
      message: `Estructura creada sin documentos iniciales`,
      empty: true
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error creando estructura vacía');
  }
});

// 2. Endpoint para limpiar documentos iniciales
app.post('/api/clean-initial-docs', async (req, res) => {
  try {
    const { db, collection } = req.body;
    const database = client.db(db);
    const col = database.collection(collection);
    
    // Eliminar documentos con campos de sistema
    const result = await col.deleteMany({
      $or: [
        { _comment: { $exists: true } },
        { _createdAt: { $exists: true } },
        { __v: { $exists: true } }
      ]
    });
    
    res.json({
      success: true,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).send('Error limpiando documentos');
  }
});

// 3. Endpoints estándar CRUD
app.get('/api/databases', async (req, res) => {
  try {
    const adminDb = client.db().admin();
    const databases = await adminDb.listDatabases();
    res.json(databases.databases.map(db => db.name));
  } catch (error) {
    console.error('Error listando bases de datos:', error);
    res.status(500).send('Error listando bases de datos');
  }
});

app.get('/api/collections', async (req, res) => {
  try {
    const { db } = req.query;
    if (!db) return res.status(400).send('Nombre de base de datos requerido');
    
    const database = client.db(db);
    const collections = await database.listCollections().toArray();
    res.json(collections.map(col => col.name));
  } catch (error) {
    console.error('Error listando colecciones:', error);
    res.status(500).send('Error listando colecciones');
  }
});

app.post('/api/insert', async (req, res) => {
  try {
    const { db, collection, document } = req.body;
    const database = client.db(db);
    const col = database.collection(collection);
    const result = await col.insertOne(document);
    res.json({ insertedId: result.insertedId });
  } catch (error) {
    console.error('Error insertando documento:', error);
    res.status(500).send('Error insertando documento');
  }
});

app.post('/api/find', async (req, res) => {
  try {
    const { db, collection, query } = req.body;
    const database = client.db(db);
    const col = database.collection(collection);
    const documents = await col.find(query).toArray();
    
    // Filtrar campos del sistema antes de enviar
    const filteredDocs = documents.map(doc => {
      const { _id, ...rest } = doc;
      Object.keys(rest).forEach(key => {
        if (key.startsWith('_') || key === '__v') delete rest[key];
      });
      return { _id, ...rest };
    });
    
    res.json(filteredDocs);
  } catch (error) {
    console.error('Error buscando documentos:', error);
    res.status(500).send('Error buscando documentos');
  }
});

app.post('/api/update', async (req, res) => {
  try {
    const { db, collection, filter, update } = req.body;
    const database = client.db(db);
    const col = database.collection(collection);
    const result = await col.updateMany(filter, update);
    res.json({ modifiedCount: result.modifiedCount });
  } catch (error) {
    console.error('Error actualizando documentos:', error);
    res.status(500).send('Error actualizando documentos');
  }
});

app.post('/api/delete', async (req, res) => {
  try {
    const { db, collection, query } = req.body;
    const database = client.db(db);
    const col = database.collection(collection);
    const result = await col.deleteMany(query);
    res.json({ deletedCount: result.deletedCount });
  } catch (error) {
    console.error('Error eliminando documentos:', error);
    res.status(500).send('Error eliminando documentos');
  }
});

app.get('/api/fields', async (req, res) => {
  try {
    const { db, collection } = req.query;
    const database = client.db(db);
    const col = database.collection(collection);
    const document = await col.findOne({});
    
    if (!document) {
      return res.json([]);
    }
    
    // Filtrar campos del sistema
    const fields = Object.keys(document).filter(
      key => !key.startsWith('_') && key !== '__v'
    );
    
    res.json(fields);
  } catch (error) {
    console.error('Error obteniendo campos:', error);
    res.status(500).send('Error obteniendo campos');
  }
});

app.listen(port, () => {
  console.log(`Servidor backend corriendo en http://localhost:${port}`);
}); 