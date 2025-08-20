import express from 'express';
// Importar cliente gRPC
import clienteTareas from './cliente-grpc.js';

const aplicacion = express();
const PUERTO = process.env.PORT || 3000;

// Middleware para parsear JSON
aplicacion.use(express.json());

// Ruta de prueba básica
aplicacion.get('/', (peticion, respuesta) => {
  respuesta.json({ 
    mensaje: '¡Hola Mundo! Gateway de Tareas funcionando',
    timestamp: new Date().toISOString(),
    puerto: PUERTO
  });
});

aplicacion.get('/', (peticion, respuesta) => {
  respuesta.json({ 
    estado: 'ok',
    servicio: 'Gateway Tareas Express',
    version: '1.0.0'
  });
});

// GET /tareas - Listar tareas con paginación
aplicacion.get('/tareas', (req, res) => {
  // Parsear y validar query params
  let limite = parseInt(req.query.limite, 10);
  let desplazamiento = parseInt(req.query.desplazamiento, 10);
  if (isNaN(limite) || limite < 1) limite = 10;
  if (isNaN(desplazamiento) || desplazamiento < 0) desplazamiento = 0;

  // Llamar al método gRPC ListarTareas
  clienteTareas.ListarTareas(
    { limite, desplazamiento },
    (err, respuesta) => {
      if (err) {
        return res.status(502).json({ error: 'Error al conectar con gRPC', detalles: err.message });
      }
      // Formato esperado: { datos: [Tarea], total: number }
      res.json({
        datos: respuesta.datos,
        total: respuesta.total
      });
    }
  );
});

// TODO: Aquí deben implementar las rutas para tareas:
// GET /tareas/:id - Obtener tarea por ID
// POST /tareas - Crear nueva tarea
// PUT /tareas/:id - Actualizar tarea completa
// PATCH /tareas/:id - Actualizar tarea parcial
// DELETE /tareas/:id - Eliminar tarea

aplicacion.listen(PUERTO, () => {
  console.log(`🚀 Servidor Express iniciado en puerto ${PUERTO}`);
  console.log(`📝 Visita http://localhost:${PUERTO} para verificar`);
  console.log(`💡 Implementa las rutas de tareas usando gRPC!`);
});