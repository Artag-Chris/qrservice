import { Request, Response } from 'express';
import QrService from './qr.service';
import { GenerateQrDto, UrlQrDto, ContactQrDto, WifiQrDto } from '../domain/dtos/qr.dto';

/* 
Controlador para el manejo de códigos QR
*/

export class QrController {
    constructor(
        private readonly qrService = new QrService(),
    ) { }

    /**
     * Genera un código QR desde texto
     * POST /api/qr/generate
     */
    generateQr = async (req: Request, res: Response) => {
        try {
            const payload: GenerateQrDto = req.body;
            const result = await this.qrService.generateQrAsBase64(payload);
            
            if (result.success) {
                res.status(200).json(result);
            } else {
                res.status(400).json(result);
            }
        } catch (error) {
            console.error('Error in generateQr controller:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: 'INTERNAL_SERVER_ERROR'
            });
        }
    }

    /**
     * Genera un código QR como buffer
     * POST /api/qr/generate-buffer
     */
    generateQrBuffer = async (req: Request, res: Response) => {
        try {
            const payload: GenerateQrDto = req.body;
            const result = await this.qrService.generateQrAsBuffer(payload);
            
            if (result.success) {
                res.status(200).json(result);
            } else {
                res.status(400).json(result);
            }
        } catch (error) {
            console.error('Error in generateQrBuffer controller:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: 'INTERNAL_SERVER_ERROR'
            });
        }
    }

    /**
     * Genera múltiples códigos QR
     * POST /api/qr/generate-multiple
     * Body: { texts: string[] }
     */
    generateMultipleQrs = async (req: Request, res: Response) => {
        try {
            const { texts } = req.body;
            const result = await this.qrService.generateMultipleQrs(texts);
            
            if (result.success) {
                res.status(200).json(result);
            } else {
                res.status(400).json(result);
            }
        } catch (error) {
            console.error('Error in generateMultipleQrs controller:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: 'INTERNAL_SERVER_ERROR'
            });
        }
    }

    /**
     * Endpoint de prueba
     * GET /api/qr/test
     */
    testQr = async (req: Request, res: Response) => {
        try {
            const testPayload: GenerateQrDto = {
                text: 'Hello QR World! Prueba desde API',
                options: {
                    width: 200,
                    margin: 2,
                    color: {
                        dark: '#000000',
                        light: '#FFFFFF'
                    }
                }
            };

            const result = await this.qrService.generateQrAsBase64(testPayload);
            res.status(200).json({
                message: 'API QR funcionando correctamente',
                test: result
            });
        } catch (error) {
            console.error('Error in testQr controller:', error);
            res.status(500).json({
                success: false,
                message: 'Error en el test del QR',
                error: 'INTERNAL_SERVER_ERROR'
            });
        }
    }

    /**
     * Genera un código QR para URL
     * POST /api/qr/url
     * Body: { url: string, title?: string, description?: string, options?: {...} }
     */
    generateUrlQr = async (req: Request, res: Response) => {
        try {
            const payload: UrlQrDto = req.body;
            const result = await this.qrService.generateUrlQr(payload);
            
            if (result.success) {
                res.status(200).json(result);
            } else {
                res.status(400).json(result);
            }
        } catch (error) {
            console.error('Error in generateUrlQr controller:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: 'INTERNAL_SERVER_ERROR'
            });
        }
    }

    /**
     * Genera un código QR para contacto
     * POST /api/qr/contact
     * Body: { firstName: string, lastName?: string, phone?: string, email?: string, company?: string, website?: string, options?: {...} }
     */
    generateContactQr = async (req: Request, res: Response) => {
        try {
            const payload: ContactQrDto = req.body;
            const result = await this.qrService.generateContactQr(payload);
            
            if (result.success) {
                res.status(200).json(result);
            } else {
                res.status(400).json(result);
            }
        } catch (error) {
            console.error('Error in generateContactQr controller:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: 'INTERNAL_SERVER_ERROR'
            });
        }
    }

    /**
     * Genera un código QR para WiFi
     * POST /api/qr/wifi
     * Body: { ssid: string, password: string, security: 'WPA'|'WEP'|'nopass', hidden?: boolean, options?: {...} }
     */
    generateWifiQr = async (req: Request, res: Response) => {
        try {
            const payload: WifiQrDto = req.body;
            const result = await this.qrService.generateWifiQr(payload);
            
            if (result.success) {
                res.status(200).json(result);
            } else {
                res.status(400).json(result);
            }
        } catch (error) {
            console.error('Error in generateWifiQr controller:', error);
            res.status(500).json({
                success: false,
                message: 'Error interno del servidor',
                error: 'INTERNAL_SERVER_ERROR'
            });
        }
    }
}
