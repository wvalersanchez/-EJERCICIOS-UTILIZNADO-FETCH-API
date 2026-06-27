// Punto de entrada de la aplicación
import { UserController } from './controllers/UserController.js';

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const app = new UserController();
    console.log('✅ Aplicación MVC con Fetch API iniciada correctamente');
    console.log('📝 Ejercicios disponibles:');
    console.log('  1. Listar usuarios');
    console.log('  2. Buscar usuario por ID');
    console.log('  3. Crear publicación (POST)');
});