import grpc from '@grpc/grpc-js';
import protoLoader from '@grpc/proto-loader';
import path from 'path';
import { fileURLToPath } from 'url';

// __dirname equivalente en ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar el proto
const paqueteDefinicion = protoLoader.loadSync(
  path.join(__dirname, '../tareas.proto'),
  { keepCase: true, longs: String, enums: String, defaults: true, oneofs: true }
);
const tareasProto = grpc.loadPackageDefinition(paqueteDefinicion).tareas;

// Crear cliente gRPC
const clienteTareas = new tareasProto.ServicioTareas(
  '172.16.2.231:50051',
  grpc.credentials.createInsecure()
);

export default clienteTareas;