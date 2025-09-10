export interface GenerateQrDto {
    text: string;
    options?: {
        errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
        type?: 'image/png' | 'image/jpeg' | 'image/webp';
        quality?: number;
        margin?: number;
        color?: {
            dark?: string;
            light?: string;
        };
        width?: number;
    };
}

export interface UrlQrDto {
    url: string;
    title?: string;
    description?: string;
    options?: {
        errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
        type?: 'image/png' | 'image/jpeg' | 'image/webp';
        quality?: number;
        margin?: number;
        color?: {
            dark?: string;
            light?: string;
        };
        width?: number;
    };
}

export interface ContactQrDto {
    firstName: string;
    lastName?: string;
    phone?: string;
    email?: string;
    company?: string;
    website?: string;
    options?: {
        errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
        type?: 'image/png' | 'image/jpeg' | 'image/webp';
        quality?: number;
        margin?: number;
        color?: {
            dark?: string;
            light?: string;
        };
        width?: number;
    };
}

export interface WifiQrDto {
    ssid: string;
    password: string;
    security: 'WPA' | 'WEP' | 'nopass';
    hidden?: boolean;
    options?: {
        errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
        type?: 'image/png' | 'image/jpeg' | 'image/webp';
        quality?: number;
        margin?: number;
        color?: {
            dark?: string;
            light?: string;
        };
        width?: number;
    };
}

export interface QrResponseDto {
    success: boolean;
    message: string;
    data?: {
        qrCode?: string; // Base64 string
        format?: string;
        size?: number;
    };
    error?: string;
}
