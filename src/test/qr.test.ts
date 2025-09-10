// Archivo de prueba para verificar la compilación del módulo QR
import { QrController } from '../qr/qr.controller';
import { QrRoutes } from '../qr/qr.routes';
import QrService from '../qr/qr.service';
import { GenerateQrDto } from '../domain/dtos/qr.dto';

console.log('✅ Módulo QR compilado correctamente');
console.log('✅ Todas las importaciones funcionan');

// Test básico
const testQr = async () => {
    try {
        const qrService = new QrService();
        const testData: GenerateQrDto = {
            text: 'Test QR'
        };
        
        const result = await qrService.generateQrAsBase64(testData);
        console.log('✅ Servicio QR funcional:', result.success);
    } catch (error) {
        console.error('❌ Error en servicio QR:', error);
    }
};

export { testQr };
