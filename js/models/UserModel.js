// Modelo: Gestiona todas las operaciones con la API
export class UserModel {
    constructor() {
        this.baseUrl = 'https://jsonplaceholder.typicode.com';
    }

    // Ejercicio 1: Obtener todos los usuarios
    async getUsers() {
        try {
            const response = await fetch(`${this.baseUrl}/users`);
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
            }
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error en getUsers:', error);
            throw error;
        }
    }

    // Ejercicio 2: Buscar usuario por ID
    async getUserById(id) {
        try {
            // Validar que el ID sea válido
            if (!id || id < 1 || id > 10) {
                throw new Error('El ID debe ser un número entre 1 y 10');
            }

            const response = await fetch(`${this.baseUrl}/users/${id}`);
            
            // Si el usuario no existe, la API devuelve 404
            if (response.status === 404) {
                throw new Error(`Usuario con ID ${id} no encontrado`);
            }
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
            }
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error en getUserById:', error);
            throw error;
        }
    }

    // Ejercicio 3: Crear una nueva publicación
    async createPost(postData) {
        try {
            // Validar datos requeridos
            if (!postData.title || !postData.body || !postData.userId) {
                throw new Error('Título, contenido y userId son requeridos');
            }

            const response = await fetch(`${this.baseUrl}/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: postData.title,
                    body: postData.body,
                    userId: postData.userId
                })
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error en createPost:', error);
            throw error;
        }
    }

    // Método adicional: Validar ID
    validateId(id) {
        const numId = Number(id);
        if (isNaN(numId) || !Number.isInteger(numId) || numId < 1 || numId > 10) {
            throw new Error('El ID debe ser un número entero entre 1 y 10');
        }
        return numId;
    }
}