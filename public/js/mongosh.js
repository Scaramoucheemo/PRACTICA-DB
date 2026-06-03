  // Elementos del DOM
  const dbSelect = document.getElementById('database');
  const collectionSelect = document.getElementById('collection');
  const refreshBtn = document.getElementById('refresh-btn');
  const refreshText = document.getElementById('refresh-text');
  const refreshLoader = document.getElementById('refresh-loader');
  const createDbBtn = document.getElementById('create-db-btn');
  
  // Formularios
  const insertData = document.getElementById('insert-data');
  const insertBtn = document.getElementById('insert-btn');
  const insertText = document.getElementById('insert-text');
  const insertLoader = document.getElementById('insert-loader');
  const insertMessage = document.getElementById('insert-message');
  const insertSuggestions = document.getElementById('insert-suggestions');
  
  const deleteQuery = document.getElementById('delete-query');
  const deleteBtn = document.getElementById('delete-btn');
  const deleteText = document.getElementById('delete-text');
  const deleteLoader = document.getElementById('delete-loader');
  const deleteMessage = document.getElementById('delete-message');
  const deleteSuggestions = document.getElementById('delete-suggestions');
  
  const updateFilter = document.getElementById('update-filter');
  const updateData = document.getElementById('update-data');
  const updateBtn = document.getElementById('update-btn');
  const updateText = document.getElementById('update-text');
  const updateLoader = document.getElementById('update-loader');
  const updateMessage = document.getElementById('update-message');
  const updateFilterSuggestions = document.getElementById('update-filter-suggestions');
  const updateDataSuggestions = document.getElementById('update-data-suggestions');
  
  const findQuery = document.getElementById('find-query');
  const findBtn = document.getElementById('find-btn');
  const findText = document.getElementById('find-text');
  const findLoader = document.getElementById('find-loader');
  const findSuggestions = document.getElementById('find-suggestions');
  
  // Tabla de resultados
  const tableHeader = document.getElementById('table-header');
  const tableBody = document.getElementById('table-body');
  
  // Elementos del modal
  const createDbModal = document.getElementById('create-db-modal');
  const modalDbName = document.getElementById('modal-db-name');
  const modalCollectionName = document.getElementById('modal-collection-name');
  const cancelCreateDb = document.getElementById('cancel-create-db');
  const confirmCreateDb = document.getElementById('confirm-create-db');
  const createDbText = document.getElementById('create-db-text');
  const createDbLoader = document.getElementById('create-db-loader');

  // Variables de estado
  let currentDb = '';
  let currentCollection = '';
  let currentFields = [];
  let isLoading = false;

  // Cargar bases de datos al iniciar
  document.addEventListener('DOMContentLoaded', () => {
      loadDatabases();
      
      // Event listeners
      refreshBtn.addEventListener('click', loadDatabases);
      dbSelect.addEventListener('change', loadCollections);
      collectionSelect.addEventListener('change', (e) => {
          currentCollection = e.target.value;
          if (currentCollection) {
              loadCollectionFields();
              findDocuments();
          }
      });
      
      // Botones de acciones
      insertBtn.addEventListener('click', insertDocument);
      deleteBtn.addEventListener('click', deleteDocuments);
      updateBtn.addEventListener('click', updateDocuments);
      findBtn.addEventListener('click', findDocuments);
      
      // Sugerencias para inputs JSON
      setupJsonInputSuggestions(insertData, insertSuggestions);
      setupJsonInputSuggestions(deleteQuery, deleteSuggestions);
      setupJsonInputSuggestions(updateFilter, updateFilterSuggestions);
      setupJsonInputSuggestions(updateData, updateDataSuggestions);
      setupJsonInputSuggestions(findQuery, findSuggestions);
      
      // Listeners para creación de DB
      createDbBtn.addEventListener('click', showCreateDbModal);
      cancelCreateDb.addEventListener('click', hideCreateDbModal);
      confirmCreateDb.addEventListener('click', createNewDatabase);
  });

  // Configurar sugerencias para inputs JSON
  function setupJsonInputSuggestions(inputElement, suggestionsElement) {
      inputElement.addEventListener('input', function() {
          const cursorPos = this.selectionStart;
          const text = this.value.substring(0, cursorPos);
          
          // Detectar si estamos dentro de un objeto o array
          if (text.match(/"\s*:\s*$/)) {
              showFieldSuggestions(suggestionsElement);
          } else if (text.match(/"\s*$/)) {
              showOperatorSuggestions(suggestionsElement);
          } else {
              suggestionsElement.style.display = 'none';
          }
      });
      
      inputElement.addEventListener('focus', function() {
          if (this.value.trim() === '') {
              showInitialSuggestions(suggestionsElement);
          }
      });
      
      inputElement.addEventListener('blur', function() {
          setTimeout(() => {
              suggestionsElement.style.display = 'none';
          }, 200);
      });
  }

  function showInitialSuggestions(suggestionsElement) {
      suggestionsElement.innerHTML = '';
      
      if (currentFields.length > 0) {
          currentFields.forEach(field => {
              const item = document.createElement('div');
              item.className = 'suggestion-item';
              item.textContent = `"${field}": `;
              item.addEventListener('click', () => {
                  insertAtCursor(suggestionsElement.previousElementSibling, `"${field}": `);
                  suggestionsElement.style.display = 'none';
              });
              suggestionsElement.appendChild(item);
          });
          
          suggestionsElement.style.display = 'block';
      }
  }

  function showFieldSuggestions(suggestionsElement) {
      suggestionsElement.innerHTML = '';
      
      const commonValues = {
          "string": '"valor"',
          "number": "123",
          "boolean": "true",
          "date": 'new Date("2023-01-01")',
          "object": "{}",
          "array": "[]"
      };
      
      Object.entries(commonValues).forEach(([type, value]) => {
          const item = document.createElement('div');
          item.className = 'suggestion-item';
          item.textContent = value + (type !== "object" && type !== "array" ? ',' : '');
          item.addEventListener('click', () => {
              insertAtCursor(suggestionsElement.previousElementSibling, value + (type !== "object" && type !== "array" ? ',' : ''));
              suggestionsElement.style.display = 'none';
          });
          suggestionsElement.appendChild(item);
      });
      
      suggestionsElement.style.display = 'block';
  }

  function showOperatorSuggestions(suggestionsElement) {
      suggestionsElement.innerHTML = '';
      
      const operators = ["$eq", "$ne", "$gt", "$gte", "$lt", "$lte", "$in", "$nin", "$and", "$or", "$not", "$nor", "$exists", "$type", "$expr", "$jsonSchema", "$mod", "$regex", "$text", "$where", "$geoIntersects", "$geoWithin", "$near", "$nearSphere", "$all", "$elemMatch", "$size", "$bitsAllClear", "$bitsAllSet", "$bitsAnyClear", "$bitsAnySet", "$comment", "$meta", "$slice"];
      
      operators.forEach(op => {
          const item = document.createElement('div');
          item.className = 'suggestion-item';
          item.textContent = op;
          item.addEventListener('click', () => {
              insertAtCursor(suggestionsElement.previousElementSibling, op);
              suggestionsElement.style.display = 'none';
          });
          suggestionsElement.appendChild(item);
      });
      
      suggestionsElement.style.display = 'block';
  }

  function insertAtCursor(inputElement, text) {
      const startPos = inputElement.selectionStart;
      const endPos = inputElement.selectionEnd;
      const currentValue = inputElement.value;
      
      inputElement.value = currentValue.substring(0, startPos) + text + currentValue.substring(endPos);
      inputElement.selectionStart = inputElement.selectionEnd = startPos + text.length;
      inputElement.focus();
      
      // Disparar evento de input para posibles actualizaciones
      const event = new Event('input', { bubbles: true });
      inputElement.dispatchEvent(event);
  }

  // Cargar lista de bases de datos
  async function loadDatabases() {
      try {
          setLoading(true, refreshText, refreshLoader);
          const response = await fetch('http://localhost:3000/api/databases');
          const databases = await response.json();
          
          dbSelect.innerHTML = '';
          databases.forEach(db => {
              const option = document.createElement('option');
              option.value = db;
              option.textContent = db;
              dbSelect.appendChild(option);
          });
          
          if (databases.length > 0) {
              currentDb = databases[0];
              await loadCollections();
          }
      } catch (error) {
          showMessage('Error al cargar bases de datos: ' + error.message, 'error', insertMessage);
      } finally {
          setLoading(false, refreshText, refreshLoader);
      }
  }

  // Cargar colecciones de la base de datos seleccionada
  async function loadCollections() {
      currentDb = dbSelect.value;
      if (!currentDb) return;
      
      try {
          setLoading(true, refreshText, refreshLoader);
          const response = await fetch(`http://localhost:3000/api/collections?db=${currentDb}`);
          const collections = await response.json();
          
          collectionSelect.innerHTML = '';
          collections.forEach(col => {
              const option = document.createElement('option');
              option.value = col;
              option.textContent = col;
              collectionSelect.appendChild(option);
          });
          
          if (collections.length > 0) {
              currentCollection = collections[0];
              await loadCollectionFields();
              await findDocuments();
          }
      } catch (error) {
          showMessage('Error al cargar colecciones: ' + error.message, 'error', insertMessage);
      } finally {
          setLoading(false, refreshText, refreshLoader);
      }
  }

  // Cargar campos de la colección actual
  async function loadCollectionFields() {
      if (!currentDb || !currentCollection) return;
      
      try {
          const response = await fetch(`http://localhost:3000/api/fields?db=${currentDb}&collection=${currentCollection}`);
          const fields = await response.json();
          currentFields = fields;
      } catch (error) {
          console.error('Error al cargar campos:', error);
          currentFields = [];
      }
  }

  // Insertar documento
  async function insertDocument() {
      if (!validateInput(insertData)) return;
      
      try {
          setLoading(true, insertText, insertLoader);
          const doc = JSON.parse(insertData.value);
          const response = await fetch('http://localhost:3000/api/insert', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  db: currentDb,
                  collection: currentCollection,
                  document: doc
              })
          });
          
          if (!response.ok) {
              throw new Error(await response.text());
          }
          
          const result = await response.json();
          showMessage('Documento insertado correctamente. ID: ' + result.insertedId, 'success', insertMessage);
          await findDocuments();
          insertData.value = '';
      } catch (error) {
          showMessage('Error al insertar: ' + error.message, 'error', insertMessage);
      } finally {
          setLoading(false, insertText, insertLoader);
      }
  }

  // Eliminar documentos
  async function deleteDocuments() {
      if (!validateInput(deleteQuery)) return;
      
      try {
          setLoading(true, deleteText, deleteLoader);
          const query = JSON.parse(deleteQuery.value);
          const response = await fetch('http://localhost:3000/api/delete', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  db: currentDb,
                  collection: currentCollection,
                  query: query
              })
          });
          
          if (!response.ok) {
              throw new Error(await response.text());
          }
          
          const result = await response.json();
          showMessage(`${result.deletedCount} documentos eliminados`, 'success', deleteMessage);
          await findDocuments();
          deleteQuery.value = '';
      } catch (error) {
          showMessage('Error al eliminar: ' + error.message, 'error', deleteMessage);
      } finally {
          setLoading(false, deleteText, deleteLoader);
      }
  }

  // Actualizar documentos
  async function updateDocuments() {
      if (!validateInput(updateFilter) || !validateInput(updateData)) return;
      
      try {
          setLoading(true, updateText, updateLoader);
          const filter = JSON.parse(updateFilter.value);
          const update = JSON.parse(updateData.value);
          
          const response = await fetch('http://localhost:3000/api/update', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  db: currentDb,
                  collection: currentCollection,
                  filter: filter,
                  update: update
              })
          });
          
          if (!response.ok) {
              throw new Error(await response.text());
          }
          
          const result = await response.json();
          showMessage(`${result.modifiedCount} documentos actualizados`, 'success', updateMessage);
          await findDocuments();
      } catch (error) {
          showMessage('Error al actualizar: ' + error.message, 'error', updateMessage);
      } finally {
          setLoading(false, updateText, updateLoader);
      }
  }

  // Buscar documentos
  async function findDocuments() {
      let query = {};
      if (findQuery.value.trim()) {
          try {
              query = JSON.parse(findQuery.value);
          } catch (error) {
              showMessage('Error en el formato del filtro: ' + error.message, 'error');
              return;
          }
      }
      
      try {
          setLoading(true, findText, findLoader);
          const response = await fetch('http://localhost:3000/api/find', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  db: currentDb,
                  collection: currentCollection,
                  query: query
              })
          });
          
          if (!response.ok) {
              throw new Error(await response.text());
          }
          
          const documents = await response.json();
          displayResults(documents);
      } catch (error) {
          showMessage('Error al buscar documentos: ' + error.message, 'error');
      } finally {
          setLoading(false, findText, findLoader);
      }
  }

  // Mostrar resultados en tabla
  function displayResults(documents) {
      tableHeader.innerHTML = '';
      tableBody.innerHTML = '';
      
      if (documents.length === 0) {
          showMessage('No se encontraron documentos', 'info');
          return;
      }
      
      // Crear encabezados
      const headers = new Set();
      documents.forEach(doc => {
          Object.keys(doc).forEach(key => headers.add(key));
      });
      
      headers.forEach(header => {
          const th = document.createElement('th');
          th.textContent = header;
          tableHeader.appendChild(th);
      });
      
      // Llenar tabla con datos
      documents.forEach(doc => {
          const tr = document.createElement('tr');
          
          headers.forEach(header => {
              const td = document.createElement('td');
              let value = doc[header];
              
              if (value && typeof value === 'object') {
                  if (header === '_id') {
                      value = `ObjectId("${value.toString()}")`;
                  } else {
                      value = JSON.stringify(value);
                  }
              } else if (value === undefined) {
                  value = 'null';
              }
              
              td.textContent = value;
              tr.appendChild(td);
          });
          
          tableBody.appendChild(tr);
      });
  }

  // Validar entrada JSON
  function validateInput(inputElement) {
      try {
          if (!inputElement.value.trim()) {
              throw new Error('El campo no puede estar vacío');
          }
          JSON.parse(inputElement.value);
          return true;
      } catch (error) {
          showMessage('Error en formato JSON: ' + error.message, 'error');
          inputElement.focus();
          return false;
      }
  }

  // Mostrar mensajes
  function showMessage(message, type = 'info', element = null) {
      const msgElement = element || document.createElement('div');
      msgElement.className = type + '-message';
      msgElement.textContent = message;
      
      if (!element) {
          document.body.appendChild(msgElement);
          setTimeout(() => msgElement.remove(), 5000);
      }
  }

  // Control de estado de carga
  function setLoading(loading, textElement, loaderElement) {
      isLoading = loading;
      if (loading) {
          textElement.style.display = 'none';
          loaderElement.style.display = 'inline-block';
      } else {
          textElement.style.display = 'inline';
          loaderElement.style.display = 'none';
      }
      
      // Deshabilitar botones mientras carga
      [insertBtn, deleteBtn, updateBtn, findBtn, refreshBtn].forEach(btn => {
          btn.disabled = loading;
      });
  }

  // Funciones para comandos predefinidos
  function setInsertCommand(method, document) {
      const docStr = JSON.stringify(document, null, 2);
      insertData.value = docStr;
      insertData.focus();
  }

  function setDeleteCommand(method, query) {
      const queryStr = JSON.stringify(query, null, 2);
      deleteQuery.value = queryStr;
      deleteQuery.focus();
  }

  function setUpdateCommand(method, filter, update) {
      const filterStr = JSON.stringify(filter, null, 2);
      const updateStr = JSON.stringify(update, null, 2);
      
      updateFilter.value = filterStr;
      updateData.value = updateStr;
      updateFilter.focus();
  }

  function setFindCommand(method, query) {
      let queryStr = JSON.stringify(query, null, 2);
      findQuery.value = queryStr;
      findQuery.focus();
      
      return {
          limit: function(n) {
              findQuery.value = JSON.stringify({...JSON.parse(findQuery.value), $limit: n}, null, 2);
              return this;
          },
          sort: function(sortObj) {
              findQuery.value = JSON.stringify({...JSON.parse(findQuery.value), $sort: sortObj}, null, 2);
              return this;
          }
      };
  }

  // Funciones para creación de DB
  function showCreateDbModal() {
      modalDbName.value = '';
      modalCollectionName.value = '';
      createDbModal.style.display = 'flex';
      modalDbName.focus();
  }

  function hideCreateDbModal() {
      createDbModal.style.display = 'none';
  }

  async function createNewDatabase() {
      const dbName = modalDbName.value.trim();
      const collectionName = modalCollectionName.value.trim() || 'default';
      
      if (!dbName) {
          showMessage('Debe ingresar un nombre para la base de datos', 'error');
          return;
      }

      try {
          setLoading(true, createDbText, createDbLoader);
          
          const response = await fetch('http://localhost:3000/api/create-database', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  db: dbName,
                  collection: collectionName
              })
          });
          
          if (!response.ok) {
              throw new Error(await response.text());
          }
          
          const result = await response.json();
          showMessage(`Base de datos "${dbName}" creada exitosamente`, 'success');
          hideCreateDbModal();
          await loadDatabases();
          
          // Seleccionar la nueva base de datos
          dbSelect.value = dbName;
          currentDb = dbName;
          await loadCollections();
          
      } catch (error) {
          showMessage('Error al crear la base de datos: ' + error.message, 'error');
      } finally {
          setLoading(false, createDbText, createDbLoader);
      }
  }