<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$dbname = 'mi_base_de_datos';

try {
    // Conectar a la base de datos
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);
} catch (PDOException $e) {
    die("Error en la conexión: " . $e->getMessage());
}

// Insertar registro
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['insertar_registro'])) {
    $nombres = $_POST['nombres'] ?? '';
    $apellidos = $_POST['apellidos'] ?? '';
    $telefono = $_POST['telefono'] ?? '';
    $correo = $_POST['correo'] ?? '';

    if (!empty($nombres) && !empty($apellidos) && !empty($telefono) && !empty($correo)) {
        $sql = "INSERT INTO personas (nombres, apellidos, telefono, correo) VALUES (:nombres, :apellidos, :telefono, :correo)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute(['nombres' => $nombres, 'apellidos' => $apellidos, 'telefono' => $telefono, 'correo' => $correo]);

        header("Location: " . $_SERVER['PHP_SELF']);
        exit();
    } else {
        echo "Error: Todos los campos son obligatorios.";
    }
}

// Modificar registro
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['modificar_registro'])) {
    $id = $_POST['id'] ?? '';
    $nombres = $_POST['nombres'] ?? '';
    $apellidos = $_POST['apellidos'] ?? '';
    $telefono = $_POST['telefono'] ?? '';
    $correo = $_POST['correo'] ?? '';

    if (!empty($id) && !empty($nombres) && !empty($apellidos) && !empty($telefono) && !empty($correo)) {
        $sql = "UPDATE personas SET nombres=:nombres, apellidos=:apellidos, telefono=:telefono, correo=:correo WHERE id=:id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute(['id' => $id, 'nombres' => $nombres, 'apellidos' => $apellidos, 'telefono' => $telefono, 'correo' => $correo]);

        header("Location: " . $_SERVER['PHP_SELF']);
        exit();
    } else {
        echo "Error: Todos los campos son obligatorios.";
    }
}

// Eliminar registro
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['eliminar_registro'])) {
    $id = $_POST['id'] ?? '';

    if (!empty($id)) {
        $sql = "DELETE FROM personas WHERE id=:id";
        $stmt = $pdo->prepare($sql);
        $stmt->execute(['id' => $id]);

        header("Location: " . $_SERVER['PHP_SELF']);
        exit();
    } else {
        echo "Error: Se requiere un ID.";
    }
}

// Configuración de paginación
$registros_por_pagina = 10;
$pagina_actual = isset($_GET['pagina']) ? (int)$_GET['pagina'] : 1;
$offset = ($pagina_actual - 1) * $registros_por_pagina;
$busqueda = $_GET['busqueda'] ?? '';

// Lógica de búsqueda y paginación
if (!empty($busqueda)) {
    // Consulta para contar total de registros en búsqueda
    $sql_count = "SELECT COUNT(*) FROM personas 
                 WHERE nombres LIKE :busqueda 
                 OR apellidos LIKE :busqueda 
                 OR telefono LIKE :busqueda 
                 OR correo LIKE :busqueda";
    $stmt_count = $pdo->prepare($sql_count);
    $stmt_count->execute(['busqueda' => "%$busqueda%"]);
    $total_registros = $stmt_count->fetchColumn();
    
    // Consulta para obtener registros con paginación
    $sql = "SELECT * FROM personas 
            WHERE nombres LIKE :busqueda 
            OR apellidos LIKE :busqueda 
            OR telefono LIKE :busqueda 
            OR correo LIKE :busqueda
            LIMIT :limit OFFSET :offset";
    $stmt = $pdo->prepare($sql);
    $stmt->bindValue(':busqueda', "%$busqueda%");
    $stmt->bindValue(':limit', $registros_por_pagina, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();
    $registros = $stmt->fetchAll(PDO::FETCH_ASSOC);
} else {
    // Consulta normal con paginación
    $total_registros = $pdo->query("SELECT COUNT(*) FROM personas")->fetchColumn();
    
    $sql = "SELECT * FROM personas LIMIT :limit OFFSET :offset";
    $stmt = $pdo->prepare($sql);
    $stmt->bindValue(':limit', $registros_por_pagina, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();
    $registros = $stmt->fetchAll(PDO::FETCH_ASSOC);
}

$total_paginas = ceil($total_registros / $registros_por_pagina);
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestión de Personas</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
</head>
<style>
    .back-to-menu {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    background-color: #c2185b;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s;
}
.back-to-menu:hover {
    background-color: #e04080;
}
</style>
<body>
<button class="back-to-menu" onclick="location.href='/sistem/public/index.html'">← Volver al Menú</button>
    <div class="container mt-4">
        <h2 class="text-center">Gestión de Personas</h2>

        <div class="row mt-4">
            <!-- 🟢 TABLA (8 COLUMNAS) -->
            <div class="col-md-8">
                <!-- 🟢 Barra de búsqueda -->
                <form method="get" class="mb-3">
                    <div class="input-group">
                        <input type="text" name="busqueda" class="form-control"
                            placeholder="Buscar por nombre, apellido, teléfono o correo"
                            value="<?php echo htmlspecialchars($busqueda); ?>">
                        <button type="submit" class="btn btn-primary">Buscar</button>
                        <a href="<?php echo $_SERVER['PHP_SELF']; ?>" class="btn btn-secondary">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-clockwise" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"/>
                                <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"/>
                            </svg>
                        </a>
                    </div>
                </form>
                <table class="table table-bordered table-sm">
                    <thead class="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Nombres</th>
                            <th>Apellidos</th>
                            <th>Teléfono</th>
                            <th>Correo</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($registros as $persona) : ?>
                        <tr>
                            <td><?php echo $persona['id']; ?></td>
                            <td><?php echo $persona['nombres']; ?></td>
                            <td><?php echo $persona['apellidos']; ?></td>
                            <td><?php echo $persona['telefono']; ?></td>
                            <td><?php echo $persona['correo']; ?></td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>

                <!-- PAGINACIÓN -->
            <!-- Reemplaza la sección de PAGINACIÓN con este código -->
<nav>
    <ul class="pagination justify-content-center">
        <!-- Botón Anterior -->
        <li class="page-item <?= ($pagina_actual <= 1) ? 'disabled' : '' ?>">
            <a class="page-link" href="?pagina=<?= $pagina_actual - 1 ?><?= !empty($busqueda) ? '&busqueda='.urlencode($busqueda) : '' ?>" aria-label="Anterior">
                <span aria-hidden="true">&laquo;</span>
            </a>
        </li>
        
        <!-- Mostrar siempre la primera página -->
        <li class="page-item <?= ($pagina_actual == 1) ? 'active' : '' ?>">
            <a class="page-link" href="?pagina=1<?= !empty($busqueda) ? '&busqueda='.urlencode($busqueda) : '' ?>">1</a>
        </li>
        
        <!-- Mostrar puntos suspensivos si hay muchas páginas antes -->
        <?php if ($pagina_actual > 4): ?>
            <li class="page-item disabled"><span class="page-link">...</span></li>
        <?php endif; ?>
        
        <!-- Mostrar páginas alrededor de la actual -->
        <?php 
        $start = max(2, $pagina_actual - 2);
        $end = min($total_paginas - 1, $pagina_actual + 2);
        
        for ($i = $start; $i <= $end; $i++): 
            if ($i > 1 && $i < $total_paginas): ?>
                <li class="page-item <?= ($pagina_actual == $i) ? 'active' : '' ?>">
                    <a class="page-link" href="?pagina=<?= $i ?><?= !empty($busqueda) ? '&busqueda='.urlencode($busqueda) : '' ?>"><?= $i ?></a>
                </li>
            <?php endif;
        endfor; ?>
        
        <!-- Mostrar puntos suspensivos si hay muchas páginas después -->
        <?php if ($pagina_actual < $total_paginas - 3): ?>
            <li class="page-item disabled"><span class="page-link">...</span></li>
        <?php endif; ?>
        
        <!-- Mostrar siempre la última página si hay más de una -->
        <?php if ($total_paginas > 1): ?>
            <li class="page-item <?= ($pagina_actual == $total_paginas) ? 'active' : '' ?>">
                <a class="page-link" href="?pagina=<?= $total_paginas ?><?= !empty($busqueda) ? '&busqueda='.urlencode($busqueda) : '' ?>"><?= $total_paginas ?></a>
            </li>
        <?php endif; ?>
        
        <!-- Botón Siguiente -->
        <li class="page-item <?= ($pagina_actual >= $total_paginas) ? 'disabled' : '' ?>">
            <a class="page-link" href="?pagina=<?= $pagina_actual + 1 ?><?= !empty($busqueda) ? '&busqueda='.urlencode($busqueda) : '' ?>" aria-label="Siguiente">
                <span aria-hidden="true">&raquo;</span>
            </a>
        </li>
    </ul>
</nav>
            </div>

            <!-- 🔵 FORMULARIOS (4 COLUMNAS) -->
            <div class="col-md-4">
                <!-- Formulario de Insertar -->
                <div class="card mb-2">
                    <div class="card-header bg-success text-white p-2">Insertar Persona</div>
                    <div class="card-body p-2">
                        <form method="post">
                            <div class="row gx-2">
                                <div class="col-6">
                                    <input class="form-control form-control-sm mb-1" type="text" name="nombres"
                                        placeholder="Nombres" required>
                                </div>
                                <div class="col-6">
                                    <input class="form-control form-control-sm mb-1" type="text" name="apellidos"
                                        placeholder="Apellidos" required>
                                </div>
                            </div>

                            <div class="row gx-2">
                                <div class="col-5">
                                    <input class="form-control form-control-sm mb-1" type="text" name="telefono"
                                        placeholder="Teléfono" required>
                                </div>
                                <div class="col-7">
                                    <input class="form-control form-control-sm mb-1" type="email" name="correo"
                                        placeholder="Correo" required>
                                </div>
                            </div>
                            <button type="submit" name="insertar_registro"
                                class="btn btn-success btn-sm w-100">Insertar</button>
                        </form>
                    </div>
                </div>

                <!-- Formulario de Modificar -->
                <div class="card mb-2">
                    <div class="card-header bg-warning p-2">Modificar Persona</div>
                    <div class="card-body p-2">
                        <form method="post">
                            <input class="form-control form-control-sm mb-1" type="text" name="id" placeholder="ID"
                                required>

                            <div class="row gx-2">
                                <div class="col-6">
                                    <input class="form-control form-control-sm mb-1" type="text" name="nombres"
                                        placeholder="Nombres" required>
                                </div>
                                <div class="col-6">
                                    <input class="form-control form-control-sm mb-1" type="text" name="apellidos"
                                        placeholder="Apellidos" required>
                                </div>
                            </div>

                            <div class="row gx-2">
                                <div class="col-5">
                                    <input class="form-control form-control-sm mb-1" type="text" name="telefono"
                                        placeholder="Teléfono" required>
                                </div>
                                <div class="col-7">
                                    <input class="form-control form-control-sm mb-1" type="email" name="correo"
                                        placeholder="Correo" required>
                                </div>
                            </div>

                            <button type="submit" name="modificar_registro"
                                class="btn btn-warning btn-sm w-100">Modificar</button>
                        </form>
                    </div>
                </div>

                <!-- Formulario de Eliminar -->
                <div class="card">
                    <div class="card-header bg-danger text-white p-2">Eliminar Persona</div>
                    <div class="card-body p-2">
                        <form method="post">
                            <input class="form-control form-control-sm mb-1" type="text" name="id" placeholder="ID"
                                required>
                            <button type="submit" name="eliminar_registro"
                                class="btn btn-danger btn-sm w-100">Eliminar</button>
                        </form>
                    </div>
                </div>
            </div> <!-- FIN COLUMNA DERECHA -->
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
</body>
</html>