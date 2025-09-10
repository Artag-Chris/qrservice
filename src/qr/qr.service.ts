import * as QRCode from 'qrcode';
import { GenerateQrDto, QrResponseDto, UrlQrDto, ContactQrDto, WifiQrDto } from '../domain/dtos/qr.dto';

class QrService {
    private static instance: QrService;

    /**************************************************************************************************
      Servicio para la generación y manejo de códigos QR
      - Generar QR como base64
      - Generar QR como buffer
      - Configuraciones personalizables (color, tamaño, nivel de corrección de errores)
    ***************************************************************************************************/
    constructor() {

    }

    public static getInstance(): QrService {
        if (!QrService.instance) {
            QrService.instance = new QrService();
        }
        return QrService.instance;
    }

    /**
     * Genera un código QR como string base64
     */
    async generateQrAsBase64(payload: GenerateQrDto): Promise<QrResponseDto> {
        try {
            const { text, options = {} } = payload;

            if (!text || text.trim().length === 0) {
                return {
                    success: false,
                    message: 'El texto no puede estar vacío',
                    error: 'EMPTY_TEXT'
                };
            }

            const qrOptions = {
                errorCorrectionLevel: options.errorCorrectionLevel || 'M',
                type: options.type || 'image/png',
                quality: options.quality || 0.92,
                margin: options.margin || 1,
                color: {
                    dark: options.color?.dark || '#000000',
                    light: options.color?.light || '#FFFFFF'
                },
                width: options.width || 256
            };

            const qrCodeDataURL = await QRCode.toDataURL(text, qrOptions);
            
            return {
                success: true,
                message: 'Código QR generado exitosamente',
                data: {
                    qrCode: qrCodeDataURL,
                    format: qrOptions.type,
                    size: qrOptions.width
                }
            };

        } catch (error) {
            console.error('Error generating QR code:', error);
            return {
                success: false,
                message: 'Error al generar el código QR',
                error: error instanceof Error ? error.message : 'UNKNOWN_ERROR'
            };
        }
    }

    /**
     * Genera un código QR como buffer
     */
    async generateQrAsBuffer(payload: GenerateQrDto): Promise<QrResponseDto> {
        try {
            const { text, options = {} } = payload;

            if (!text || text.trim().length === 0) {
                return {
                    success: false,
                    message: 'El texto no puede estar vacío',
                    error: 'EMPTY_TEXT'
                };
            }

            const qrOptions = {
                errorCorrectionLevel: options.errorCorrectionLevel || 'M',
                margin: options.margin || 1,
                color: {
                    dark: options.color?.dark || '#000000',
                    light: options.color?.light || '#FFFFFF'
                },
                width: options.width || 256
            };

            const qrBuffer = await QRCode.toBuffer(text, qrOptions);
            const base64String = `data:image/png;base64,${qrBuffer.toString('base64')}`;
            
            return {
                success: true,
                message: 'Código QR generado exitosamente como buffer',
                data: {
                    qrCode: base64String,
                    format: 'image/png',
                    size: qrOptions.width
                }
            };

        } catch (error) {
            console.error('Error generating QR buffer:', error);
            return {
                success: false,
                message: 'Error al generar el código QR como buffer',
                error: error instanceof Error ? error.message : 'UNKNOWN_ERROR'
            };
        }
    }

    /**
     * Genera múltiples códigos QR
     */
    async generateMultipleQrs(texts: string[]): Promise<QrResponseDto> {
        try {
            if (!texts || texts.length === 0) {
                return {
                    success: false,
                    message: 'La lista de textos no puede estar vacía',
                    error: 'EMPTY_ARRAY'
                };
            }

            const qrCodes = await Promise.all(
                texts.map(async (text) => {
                    const result = await this.generateQrAsBase64({ text });
                    return {
                        text,
                        qrCode: result.data?.qrCode,
                        success: result.success
                    };
                })
            );

            return {
                success: true,
                message: `${qrCodes.length} códigos QR generados`,
                data: {
                    qrCode: JSON.stringify(qrCodes)
                }
            };

        } catch (error) {
            console.error('Error generating multiple QR codes:', error);
            return {
                success: false,
                message: 'Error al generar múltiples códigos QR',
                error: error instanceof Error ? error.message : 'UNKNOWN_ERROR'
            };
        }
    }

    /**
     * Genera un código QR para una URL
     */
    async generateUrlQr(payload: UrlQrDto): Promise<QrResponseDto> {
        try {
            const { url, options = {} } = payload;

            // Validar URL
            if (!url || url.trim().length === 0) {
                return {
                    success: false,
                    message: 'La URL no puede estar vacía',
                    error: 'EMPTY_URL'
                };
            }

            // Validar formato de URL
            try {
                new URL(url);
            } catch {
                return {
                    success: false,
                    message: 'URL inválida. Debe incluir protocolo (http:// o https://)',
                    error: 'INVALID_URL'
                };
            }

            const qrOptions = {
                errorCorrectionLevel: options.errorCorrectionLevel || 'M',
                type: options.type || 'image/png',
                quality: options.quality || 0.92,
                margin: options.margin || 1,
                color: {
                    dark: options.color?.dark || '#000000',
                    light: options.color?.light || '#FFFFFF'
                },
                width: options.width || 256
            };

            const qrCodeDataURL = await QRCode.toDataURL(url, qrOptions);
            
            return {
                success: true,
                message: `Código QR para URL generado exitosamente`,
                data: {
                    qrCode: qrCodeDataURL,
                    format: qrOptions.type,
                    size: qrOptions.width
                }
            };

        } catch (error) {
            console.error('Error generating URL QR code:', error);
            return {
                success: false,
                message: 'Error al generar el código QR para URL',
                error: error instanceof Error ? error.message : 'UNKNOWN_ERROR'
            };
        }
    }

    /**
     * Genera un código QR para contacto (vCard)
     */
    async generateContactQr(payload: ContactQrDto): Promise<QrResponseDto> {
        try {
            const { firstName, lastName, phone, email, company, website, options = {} } = payload;

            if (!firstName || firstName.trim().length === 0) {
                return {
                    success: false,
                    message: 'El nombre es requerido',
                    error: 'EMPTY_FIRSTNAME'
                };
            }

            // Crear vCard
            let vCard = 'BEGIN:VCARD\n';
            vCard += 'VERSION:3.0\n';
            vCard += `FN:${firstName}${lastName ? ' ' + lastName : ''}\n`;
            vCard += `N:${lastName || ''};${firstName};;;\n`;
            
            if (phone) vCard += `TEL:${phone}\n`;
            if (email) vCard += `EMAIL:${email}\n`;
            if (company) vCard += `ORG:${company}\n`;
            if (website) vCard += `URL:${website}\n`;
            
            vCard += 'END:VCARD';

            const qrOptions = {
                errorCorrectionLevel: options.errorCorrectionLevel || 'M',
                type: options.type || 'image/png',
                quality: options.quality || 0.92,
                margin: options.margin || 1,
                color: {
                    dark: options.color?.dark || '#000000',
                    light: options.color?.light || '#FFFFFF'
                },
                width: options.width || 256
            };

            const qrCodeDataURL = await QRCode.toDataURL(vCard, qrOptions);
            
            return {
                success: true,
                message: `Código QR de contacto generado exitosamente`,
                data: {
                    qrCode: qrCodeDataURL,
                    format: qrOptions.type,
                    size: qrOptions.width
                }
            };

        } catch (error) {
            console.error('Error generating contact QR code:', error);
            return {
                success: false,
                message: 'Error al generar el código QR de contacto',
                error: error instanceof Error ? error.message : 'UNKNOWN_ERROR'
            };
        }
    }

    /**
     * Genera un código QR para WiFi
     */
    async generateWifiQr(payload: WifiQrDto): Promise<QrResponseDto> {
        try {
            const { ssid, password, security, hidden = false, options = {} } = payload;

            if (!ssid || ssid.trim().length === 0) {
                return {
                    success: false,
                    message: 'El SSID no puede estar vacío',
                    error: 'EMPTY_SSID'
                };
            }

            if (security !== 'nopass' && (!password || password.trim().length === 0)) {
                return {
                    success: false,
                    message: 'La contraseña es requerida para redes seguras',
                    error: 'EMPTY_PASSWORD'
                };
            }

            // Crear string WiFi
            let wifiString = `WIFI:T:${security};S:${ssid};`;
            if (security !== 'nopass') {
                wifiString += `P:${password};`;
            }
            if (hidden) {
                wifiString += 'H:true;';
            }
            wifiString += ';';

            const qrOptions = {
                errorCorrectionLevel: options.errorCorrectionLevel || 'M',
                type: options.type || 'image/png',
                quality: options.quality || 0.92,
                margin: options.margin || 1,
                color: {
                    dark: options.color?.dark || '#000000',
                    light: options.color?.light || '#FFFFFF'
                },
                width: options.width || 256
            };

            const qrCodeDataURL = await QRCode.toDataURL(wifiString, qrOptions);
            
            return {
                success: true,
                message: `Código QR de WiFi generado exitosamente`,
                data: {
                    qrCode: qrCodeDataURL,
                    format: qrOptions.type,
                    size: qrOptions.width
                }
            };

        } catch (error) {
            console.error('Error generating WiFi QR code:', error);
            return {
                success: false,
                message: 'Error al generar el código QR de WiFi',
                error: error instanceof Error ? error.message : 'UNKNOWN_ERROR'
            };
        }
    }
}

export default QrService;
