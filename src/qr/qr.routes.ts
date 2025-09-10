import { Router } from "express";
import { QrController } from "./qr.controller";

export class QrRoutes {

    static get routes(){ 
        const router = Router();
        const qrController = new QrController();

        // Rutas para códigos QR
        router.get(`/test`, qrController.testQr);
        router.post(`/generate`, qrController.generateQr);
        router.post(`/generate-buffer`, qrController.generateQrBuffer);
        router.post(`/generate-multiple`, qrController.generateMultipleQrs);
        
        // Rutas especializadas
        router.post(`/url`, qrController.generateUrlQr);
        router.post(`/contact`, qrController.generateContactQr);
        router.post(`/wifi`, qrController.generateWifiQr);
        
        return router;
    }
}
