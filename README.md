# Rifa NS200 — proyecto inicial

Este paquete es un prototipo de desarrollo, NO está listo para recibir pagos reales ni publicar una rifa.

## Incluye
- Página inicial adaptable a móvil.
- Selector visual de números de ejemplo.
- Servidor Node/Express de partida.
- Plantilla de variables de entorno.

## Antes de usar
1. Instala Node.js.
2. Ejecuta `npm install`.
3. Copia `.env.example` a `.env`.
4. No pegues credenciales privadas en el frontend ni compartas capturas donde aparezcan.
5. No conectes pagos reales hasta validar las reglas de Mercado Pago para rifas, revisar las bases y reforzar la seguridad.

La integración de pagos está intencionalmente sin activar. La confirmación de pago, reservas atómicas, validación de webhooks, autenticación de administración y despliegue seguro deben implementarse y probarse antes de producción.
