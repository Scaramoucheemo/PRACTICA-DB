-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 08-04-2025 a las 06:18:46
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `mi_base_de_datos`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `personas`
--

CREATE TABLE `personas` (
  `id` int(11) NOT NULL,
  `nombres` varchar(255) NOT NULL,
  `apellidos` varchar(255) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `correo` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `personas`
--

INSERT INTO `personas` (`id`, `nombres`, `apellidos`, `telefono`, `correo`) VALUES
(11, 'Carlos', 'González', '5551234567', 'carlos.gonzalez@example.com'),
(12, 'María', 'López', '5552345678', 'maria.lopez@example.com'),
(13, 'Juan', 'Martínez', '5553456789', 'juan.martinez@example.com'),
(14, 'Ana', 'Pérez', '5554567890', 'ana.perez@example.com'),
(15, 'Luis', 'Sánchez', '5555678901', 'luis.sanchez@example.com'),
(16, 'Gabriela', 'Ramírez', '5556789012', 'gabriela.ramirez@example.com'),
(17, 'Fernando', 'Torres', '5557890123', 'fernando.torres@example.com'),
(18, 'Laura', 'Díaz', '5558901234', 'laura.diaz@example.com'),
(19, 'Ricardo', 'Vargas', '5559012345', 'ricardo.vargas@example.com'),
(20, 'Elena', 'Castro', '5550123456', 'elena.castro@example.com'),
(21, 'Javier', 'Mendoza', '5551239876', 'javier.mendoza@example.com'),
(22, 'Patricia', 'Ortega', '5552348765', 'patricia.ortega@example.com'),
(23, 'Raúl', 'Hernández', '5553457654', 'raul.hernandez@example.com'),
(24, 'Silvia', 'Gómez', '5554566543', 'silvia.gomez@example.com'),
(27, 'Juan', 'Pérez', '555-1234', 'juan.perez@email.com'),
(28, 'María', 'Gómez', '555-5678', 'maria.gomez@email.com'),
(29, 'Carlos', 'Rodríguez', '555-8765', 'carlos.rodriguez@email.com'),
(30, 'Laura', 'Fernández', '555-4321', 'laura.fernandez@email.com'),
(31, 'Pedro', 'López', '555-6789', 'pedro.lopez@email.com'),
(32, 'Ana', 'Martínez', '555-9876', 'ana.martinez@email.com'),
(33, 'José', 'Hernández', '555-5432', 'jose.hernandez@email.com'),
(34, 'Elena', 'Díaz', '555-2109', 'elena.diaz@email.com'),
(35, 'Miguel', 'Torres', '555-7654', 'miguel.torres@email.com'),
(36, 'Sofía', 'Ruiz', '555-3210', 'sofia.ruiz@email.com'),
(37, 'Ricardo', 'Ramírez', '555-8901', 'ricardo.ramirez@email.com'),
(38, 'Daniela', 'Jiménez', '555-4567', 'daniela.jimenez@email.com'),
(39, 'Fernando', 'Mendoza', '555-6780', 'fernando.mendoza@email.com'),
(40, 'Patricia', 'Castro', '555-2345', 'patricia.castro@email.com'),
(41, 'Alberto', 'Ortiz', '555-8760', 'alberto.ortiz@email.com'),
(42, 'Gabriela', 'Morales', '555-1098', 'gabriela.morales@email.com'),
(43, 'Raúl', 'Herrera', '555-3456', 'raul.herrera@email.com'),
(44, 'Lucía', 'Vargas', '555-7650', 'lucia.vargas@email.com'),
(45, 'Andrés', 'Guzmán', '555-9012', 'andres.guzman@email.com'),
(46, 'Verónica', 'Paredes', '555-6783', 'veronica.paredes@email.com'),
(47, 'Roberto', 'Silva', '555-2341', 'roberto.silva@email.com'),
(48, 'Marta', 'Escobar', '555-6782', 'marta.escobar@email.com'),
(49, 'Javier', 'Navarro', '555-9871', 'javier.navarro@email.com'),
(50, 'Carmen', 'Lara', '555-3452', 'carmen.lara@email.com'),
(51, 'Gustavo', 'Peña', '555-7623', 'gustavo.pena@email.com'),
(52, 'Beatriz', 'Santos', '555-8714', 'beatriz.santos@email.com'),
(53, 'Felipe', 'Ríos', '555-1290', 'felipe.rios@email.com'),
(54, 'Lorena', 'Medina', '555-3567', 'lorena.medina@email.com'),
(55, 'Ángel', 'Paz', '555-4789', 'angel.paz@email.com'),
(56, 'Paola', 'Cordero', '555-2156', 'paola.cordero@email.com'),
(57, 'Emilio', 'Suárez', '555-6412', 'emilio.suarez@email.com'),
(58, 'Natalia', 'Reyes', '555-9123', 'natalia.reyes@email.com'),
(59, 'Ramón', 'Salazar', '555-7321', 'ramon.salazar@email.com'),
(60, 'Elsa', 'Figueroa', '555-6598', 'elsa.figueroa@email.com'),
(61, 'Esteban', 'Carrillo', '555-8213', 'esteban.carrillo@email.com'),
(62, 'Leticia', 'Benítez', '555-4675', 'leticia.benitez@email.com'),
(63, 'Guillermo', 'Aranda', '555-3809', 'guillermo.aranda@email.com'),
(64, 'Diana', 'Solís', '555-1298', 'diana.solis@email.com'),
(65, 'Eduardo', 'Delgado', '555-7382', 'eduardo.delgado@email.com'),
(66, 'Isabel', 'Moya', '555-8234', 'isabel.moya@email.com'),
(67, 'Ricardo', 'Campos', '555-9271', 'ricardo.campos@email.com'),
(68, 'Monica', 'Vera', '555-1463', 'monica.vera@email.com'),
(69, 'Oscar', 'Serrano', '555-5981', 'oscar.serrano@email.com'),
(70, 'Viviana', 'Meza', '555-7389', 'viviana.meza@email.com'),
(71, 'Sebastián', 'Aguilera', '555-4572', 'sebastian.aguilera@email.com'),
(72, 'Alicia', 'Barrera', '555-7893', 'alicia.barrera@email.com'),
(73, 'Héctor', 'Orozco', '555-3941', 'hector.orozco@email.com'),
(74, 'Juliana', 'Valdés', '555-8721', 'juliana.valdes@email.com'),
(75, 'Manuel', 'Quintana', '555-4512', 'manuel.quintana@email.com'),
(76, 'Andrea', 'Galván', '555-6123', 'andrea.galvan@email.com'),
(77, 'Carlos', 'Ramírez', '555-1234', 'carlos.ramirez@email.com'),
(78, 'María', 'González', '555-5678', 'maria.gonzalez@email.com'),
(79, 'Pedro', 'Hernández', '555-9876', 'pedro.hernandez@email.com'),
(80, 'Ana', 'López', '555-3456', 'ana.lopez@email.com'),
(81, 'Jorge', 'Martínez', '555-7654', 'jorge.martinez@email.com'),
(82, 'Elena', 'Díaz', '555-2468', 'elena.diaz@email.com'),
(83, 'Luis', 'Torres', '555-1357', 'luis.torres@email.com'),
(84, 'Gabriela', 'Sánchez', '555-9873', 'gabriela.sanchez@email.com'),
(85, 'Andrés', 'Vargas', '555-6543', 'andres.vargas@email.com'),
(86, 'Patricia', 'Ortiz', '555-7412', 'patricia.ortiz@email.com'),
(87, 'Sergio', 'Cruz', '555-8523', 'sergio.cruz@email.com'),
(88, 'Verónica', 'Ríos', '555-3698', 'veronica.rios@email.com'),
(89, 'Fernando', 'Reyes', '555-2587', 'fernando.reyes@email.com'),
(90, 'Isabel', 'Morales', '555-1479', 'isabel.morales@email.com'),
(91, 'Raúl', 'Pérez', '555-3697', 'raul.perez@email.com'),
(92, 'Lorena', 'Navarro', '555-9514', 'lorena.navarro@email.com'),
(93, 'Emilio', 'Mendoza', '555-7536', 'emilio.mendoza@email.com'),
(94, 'Cecilia', 'Rojas', '555-4682', 'cecilia.rojas@email.com'),
(95, 'Armando', 'Guzmán', '555-2874', 'armando.guzman@email.com'),
(96, 'Monserrat', 'Castro', '555-1953', 'monserrat.castro@email.com'),
(97, 'Ricardo', 'Herrera', '555-2367', 'ricardo.herrera@email.com'),
(98, 'Estefanía', 'Flores', '555-7856', 'estefania.flores@email.com'),
(99, 'Javier', 'Meza', '555-4132', 'javier.meza@email.com'),
(100, 'Rosa', 'Salazar', '555-6321', 'rosa.salazar@email.com'),
(101, 'Guillermo', 'Ochoa', '555-2845', 'guillermo.ochoa@email.com'),
(102, 'Jessica', 'Campos', '555-9273', 'jessica.campos@email.com'),
(103, 'Eduardo', 'Benítez', '555-3748', 'eduardo.benitez@email.com'),
(104, 'Alejandra', 'Moya', '555-1592', 'alejandra.moya@email.com'),
(105, 'Felipe', 'Soto', '555-9513', 'felipe.soto@email.com'),
(106, 'Lucía', 'Aguilera', '555-7482', 'lucia.aguilera@email.com'),
(107, 'Omar', 'Delgado', '555-6357', 'omar.delgado@email.com'),
(108, 'Diana', 'Silva', '555-4893', 'diana.silva@email.com'),
(109, 'Samuel', 'Barrera', '555-1967', 'samuel.barrera@email.com'),
(110, 'Carolina', 'Suárez', '555-8734', 'carolina.suarez@email.com'),
(111, 'Francisco', 'Lara', '555-6521', 'francisco.lara@email.com'),
(112, 'Valeria', 'Cordero', '555-7584', 'valeria.cordero@email.com'),
(113, 'Adrián', 'Peña', '555-8412', 'adrian.pena@email.com'),
(114, 'Natalia', 'Aranda', '555-6923', 'natalia.aranda@email.com'),
(115, 'Gustavo', 'Carrillo', '555-3154', 'gustavo.carrillo@email.com'),
(116, 'Julieta', 'Vera', '555-7589', 'julieta.vera@email.com'),
(117, 'Rodrigo', 'Serrano', '555-4891', 'rodrigo.serrano@email.com'),
(118, 'Vanessa', 'Figueroa', '555-3675', 'vanessa.figueroa@email.com'),
(119, 'Pablo', 'Solís', '555-8541', 'pablo.solis@email.com'),
(120, 'Daniela', 'Valdés', '555-2314', 'daniela.valdes@email.com'),
(121, 'Sebastián', 'Quintana', '555-9753', 'sebastian.quintana@email.com'),
(122, 'Andrea', 'Galván', '555-4872', 'andrea.galvan@email.com'),
(123, 'Manuel', 'Orozco', '555-1597', 'manuel.orozco@email.com'),
(124, 'Gabriela', 'Meza', '555-9432', 'gabriela.meza@email.com'),
(125, 'Ismael', 'Torres', '555-3215', 'ismael.torres@email.com'),
(126, 'Sofía', 'Hernández', '555-8762', 'sofia.hernandez@email.com'),
(127, 'Martín', 'Acosta', '555-6743', 'martin.acosta@email.com'),
(128, 'Paula', 'Zamora', '555-3892', 'paula.zamora@email.com'),
(129, 'Héctor', 'Bermúdez', '555-8123', 'hector.bermudez@email.com'),
(130, 'Valentina', 'Noriega', '555-4761', 'valentina.noriega@email.com'),
(131, 'Bruno', 'Maldonado', '555-9234', 'bruno.maldonado@email.com'),
(132, 'Fernanda', 'Ibarra', '555-5723', 'fernanda.ibarra@email.com'),
(133, 'Cristian', 'Salinas', '555-2345', 'cristian.salinas@email.com'),
(134, 'Elisa', 'Esquivel', '555-7651', 'elisa.esquivel@email.com'),
(135, 'Gonzalo', 'Miranda', '555-9087', 'gonzalo.miranda@email.com'),
(136, 'Samantha', 'Velázquez', '555-2143', 'samantha.velazquez@email.com'),
(137, 'Joaquín', 'Estrada', '555-8476', 'joaquin.estrada@email.com'),
(138, 'Bárbara', 'Rentería', '555-3912', 'barbara.renteria@email.com'),
(139, 'Ernesto', 'Pineda', '555-6374', 'ernesto.pineda@email.com'),
(140, 'Regina', 'Solano', '555-4512', 'regina.solano@email.com'),
(141, 'Arturo', 'Valencia', '555-9821', 'arturo.valencia@email.com'),
(142, 'Luisa', 'Trejo', '555-1258', 'luisa.trejo@email.com'),
(143, 'Emiliano', 'Peralta', '555-6742', 'emiliano.peralta@email.com'),
(144, 'Mariana', 'Soto', '555-3471', 'mariana.soto@email.com'),
(145, 'Agustín', 'Santana', '555-2895', 'agustin.santana@email.com'),
(146, 'Liliana', 'Márquez', '555-6013', 'liliana.marquez@email.com'),
(147, 'Iván', 'Del Valle', '555-4537', 'ivan.delvalle@email.com'),
(148, 'Natalia', 'Arellano', '555-2198', 'natalia.arellano@email.com'),
(149, 'Emanuel', 'Villalobos', '555-9076', 'emanuel.villalobos@email.com'),
(150, 'Rocío', 'Chávez', '555-3725', 'rocio.chavez@email.com'),
(151, 'Diego', 'Méndez', '555-7649', 'diego.mendez@email.com'),
(152, 'Laura', 'Carrasco', '555-8521', 'laura.carrasco@email.com'),
(153, 'Mauricio', 'Galindo', '555-4389', 'mauricio.galindo@email.com'),
(154, 'Patricia', 'Linares', '555-7154', 'patricia.linares@email.com'),
(155, 'Oscar', 'Campos', '555-2693', 'oscar.campos@email.com'),
(156, 'Fabiola', 'Cuevas', '555-9182', 'fabiola.cuevas@email.com'),
(157, 'Rodrigo', 'Navarrete', '555-7531', 'rodrigo.navarrete@email.com'),
(158, 'Clara', 'Barragán', '555-6247', 'clara.barragan@email.com'),
(159, 'Raúl', 'Valenzuela', '555-8139', 'raul.valenzuela@email.com'),
(160, 'Beatriz', 'Hinojosa', '555-2361', 'beatriz.hinojosa@email.com'),
(161, 'Santiago', 'Espinoza', '555-4827', 'santiago.espinoza@email.com'),
(162, 'Diana', 'Arce', '555-3498', 'diana.arce@email.com'),
(163, 'Leonardo', 'Vera', '555-6714', 'leonardo.vera@email.com'),
(164, 'Teresa', 'Cuevas', '555-2879', 'teresa.cuevas@email.com'),
(165, 'Jonathan', 'Franco', '555-5623', 'jonathan.franco@email.com'),
(166, 'Mónica', 'Salcedo', '555-4937', 'monica.salcedo@email.com'),
(167, 'Carlos', 'Hurtado', '555-7438', 'carlos.hurtado@email.com'),
(168, 'Alejandra', 'Montes', '555-2569', 'alejandra.montes@email.com'),
(169, 'Edgar', 'Beltrán', '555-9082', 'edgar.beltran@email.com'),
(170, 'Sofía', 'Garrido', '555-6748', 'sofia.garrido@email.com'),
(171, 'Jesús', 'Rosales', '555-7349', 'jesus.rosales@email.com'),
(172, 'Andrea', 'Fuentes', '555-8961', 'andrea.fuentes@email.com'),
(173, 'Gustavo', 'Téllez', '555-4352', 'gustavo.tellez@email.com'),
(174, 'Carmen', 'Nieto', '555-2816', 'carmen.nieto@email.com'),
(175, 'Ricardo', 'Estrada', '555-7923', 'ricardo.estrada@email.com'),
(176, 'Estela', 'Sarabia', '555-6134', 'estela.sarabia@email.com'),
(177, 'Gabriel', 'Ríos', '555-1234', 'gabriel.rios@email.com'),
(178, 'Daniela', 'Gómez', '555-5678', 'daniela.gomez@email.com'),
(179, 'Sebastián', 'López', '555-9101', 'sebastian.lopez@email.com'),
(180, 'Isabela', 'Ramírez', '555-1122', 'isabela.ramirez@email.com'),
(181, 'Fernando', 'Vargas', '555-3344', 'fernando.vargas@email.com'),
(182, 'Carla', 'Fernández', '555-5566', 'carla.fernandez@email.com'),
(183, 'Jorge', 'Ortega', '555-7788', 'jorge.ortega@email.com'),
(184, 'Lucía', 'Delgado', '555-9900', 'lucia.delgado@email.com'),
(185, 'Pablo', 'Serrano', '555-2233', 'pablo.serrano@email.com'),
(186, 'Andrea', 'Mendoza', '555-4455', 'andrea.mendoza@email.com'),
(187, 'Roberto', 'Castillo', '555-6677', 'roberto.castillo@email.com'),
(188, 'Valeria', 'Pérez', '555-8899', 'valeria.perez@email.com'),
(189, 'Manuel', 'Flores', '555-1357', 'manuel.flores@email.com'),
(190, 'Ana', 'Gutiérrez', '555-2468', 'ana.gutierrez@email.com'),
(191, 'Diego', 'Hernández', '555-3579', 'diego.hernandez@email.com'),
(192, 'María', 'Jiménez', '555-4680', 'maria.jimenez@email.com'),
(193, 'Francisco', 'Cruz', '555-5791', 'francisco.cruz@email.com'),
(194, 'Elena', 'Ramos', '555-6802', 'elena.ramos@email.com'),
(195, 'Raúl', 'Torres', '555-7913', 'raul.torres@email.com'),
(196, 'Cecilia', 'Santos', '555-8024', 'cecilia.santos@email.com');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `personas`
--
ALTER TABLE `personas`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `personas`
--
ALTER TABLE `personas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=197;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
