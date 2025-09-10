# API de Códigos QR - Documentación

## Endpoints Disponibles

### 1. Código QR Básico
**POST** `/api/qr/generate`

Genera un código QR básico a partir de cualquier texto.

```json
{
  "text": "Hola mundo desde QR",
  "options": {
    "width": 256,
    "margin": 2,
    "color": {
      "dark": "#000000",
      "light": "#FFFFFF"
    },
    "errorCorrectionLevel": "M"
  }
}
```

### 2. Código QR para URL
**POST** `/api/qr/url`

Genera un código QR que redirije a una URL específica.

```json
{
  "url": "https://www.google.com",
  "title": "Google",
  "description": "Ir a Google",
  "options": {
    "width": 300,
    "margin": 1,
    "color": {
      "dark": "#1a73e8",
      "light": "#ffffff"
    }
  }
}
```

### 3. Código QR para Contacto (vCard)
**POST** `/api/qr/contact`

Genera un código QR que contiene información de contacto.

```json
{
  "firstName": "Juan",
  "lastName": "Pérez",
  "phone": "+1234567890",
  "email": "juan.perez@email.com",
  "company": "Mi Empresa",
  "website": "https://miempresa.com",
  "options": {
    "width": 256,
    "margin": 2
  }
}
```

### 4. Código QR para WiFi
**POST** `/api/qr/wifi`

Genera un código QR para conectarse automáticamente a una red WiFi.

```json
{
  "ssid": "Mi_Red_WiFi",
  "password": "mi_password_seguro",
  "security": "WPA",
  "hidden": false,
  "options": {
    "width": 256,
    "margin": 2,
    "color": {
      "dark": "#000000",
      "light": "#ffffff"
    }
  }
}
```

### 5. Múltiples Códigos QR
**POST** `/api/qr/generate-multiple`

Genera múltiples códigos QR a la vez.

```json
{
  "texts": [
    "Texto 1",
    "Texto 2", 
    "https://ejemplo.com",
    "Otro texto más"
  ]
}
```

### 6. Test
**GET** `/api/qr/test`

Endpoint de prueba que genera un QR de ejemplo.

## Opciones Disponibles

- **width**: Ancho del código QR en píxeles (default: 256)
- **margin**: Margen alrededor del código (default: 1)
- **color.dark**: Color de los módulos oscuros (default: "#000000")
- **color.light**: Color de fondo (default: "#FFFFFF")
- **errorCorrectionLevel**: Nivel de corrección de errores
  - "L": ~7% 
  - "M": ~15% (default)
  - "Q": ~25%
  - "H": ~30%
- **type**: Formato de imagen ("image/png", "image/jpeg", "image/webp")

## Respuesta Típica

```json
{
  "success": true,
  "message": "Código QR generado exitosamente",
  "data": {
    "qrCode": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
    "format": "image/png",
    "size": 256
  }
}
```

## Ejemplos de URLs Completas

- Test: `GET http://localhost:12345/api/qr/test`
- URL: `POST http://localhost:12345/api/qr/url`
- Contacto: `POST http://localhost:12345/api/qr/contact`
- WiFi: `POST http://localhost:12345/api/qr/wifi`
- Básico: `POST http://localhost:12345/api/qr/generate`
