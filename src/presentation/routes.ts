import { Router } from 'express';
import { QrRoutes } from '../qr/qr.routes';

//import { PrismaRoutes } from '../prisma/prisma.routes';

export class AppRoutes {
  static get routes(): Router {
    const router = Router();
    /*  
    aqui iran el nombre de los modulos que usaremos y la importacion de sus rutas por defecto esta prsima como ORMs
    */
  
    // router.use(`/api/avancis`, AvancisRoutes.routes);
    
    // Rutas para códigos QR
    router.use(`/api/qr`, QrRoutes.routes);
    
  //  router.use(`/api/prisma`, PrismaRoutes.routes);
    // aqui colocare la nueva ruta para el manejo del email
 

    return router;
  }
}




