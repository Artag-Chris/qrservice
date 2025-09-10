import * as QRCode from 'qrcode';

/**
 * Métodos auxiliares para la generación de códigos QR
 */

export interface QrGeneratorOptions {
    text: string;
    format?: 'png' | 'jpeg' | 'webp';
    size?: number;
    margin?: number;
    darkColor?: string;
    lightColor?: string;
    errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
}

/**
 * Genera un QR simple con opciones básicas
 */
export const generateSimpleQr = async (text: string): Promise<string> => {
    try {
        return await QRCode.toDataURL(text, {
            width: 256,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        });
    } catch (error) {
        throw new Error(`Error generating simple QR: ${error}`);
    }
};

/**
 * Genera un QR con opciones personalizadas
 */
export const generateCustomQr = async (options: QrGeneratorOptions): Promise<string> => {
    try {
        const qrOptions = {
            width: options.size || 256,
            margin: options.margin || 2,
            color: {
                dark: options.darkColor || '#000000',
                light: options.lightColor || '#FFFFFF'
            },
            errorCorrectionLevel: options.errorCorrectionLevel || 'M',
            type: `image/${options.format || 'png'}` as const
        };

        return await QRCode.toDataURL(options.text, qrOptions);
    } catch (error) {
        throw new Error(`Error generating custom QR: ${error}`);
    }
};

/**
 * Valida si un texto es válido para generar QR
 */
export const validateQrText = (text: string): { isValid: boolean; error?: string } => {
    if (!text) {
        return { isValid: false, error: 'Text is required' };
    }
    
    if (text.trim().length === 0) {
        return { isValid: false, error: 'Text cannot be empty' };
    }
    
    if (text.length > 4296) {
        return { isValid: false, error: 'Text is too long (max 4296 characters)' };
    }
    
    return { isValid: true };
};

/**
 * Genera información sobre el QR (tamaño estimado, etc.)
 */
export const getQrInfo = (text: string) => {
    const validation = validateQrText(text);
    
    return {
        isValid: validation.isValid,
        error: validation.error,
        textLength: text.length,
        estimatedModules: Math.ceil(text.length / 8), // Estimación aproximada
        recommendedSize: text.length > 100 ? 512 : 256
    };
};
