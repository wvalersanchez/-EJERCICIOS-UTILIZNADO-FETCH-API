// Controlador: Coordina el modelo y la vista
import { UserModel } from '../models/UserModel.js';
import { UserView } from '../views/UserView.js';

export class UserController {
    constructor() {
        this.model = new UserModel();
        this.view = new UserView();
        this.init();
    }

    init() {
        // ========== EJERCICIO 1: LISTAR USUARIOS ==========
        this.view.btnListUsers.addEventListener('click', () => {
            this.handleListUsers();
        });

        // ========== EJERCICIO 2: BUSCAR USUARIO ==========
        this.view.btnSearchUser.addEventListener('click', () => {
            this.handleSearchUser();
        });

        this.view.userIdInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearchUser();
            }
        });

        this.view.btnClearSearch.addEventListener('click', () => {
            this.view.clearSearchInput();
        });

        // ========== EJERCICIO 3: CREAR PUBLICACIÓN ==========
        this.view.postForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleCreatePost();
        });

        // Cargar usuarios automáticamente al iniciar
        this.handleListUsers();
    }

    // ========== EJERCICIO 1: LISTAR USUARIOS ==========
    async handleListUsers() {
        try {
            this.view.showLoading1();
            this.view.hideError1();
            
            const users = await this.model.getUsers();
            
            this.view.renderUsers(users);
            this.view.hideLoading1();
            
        } catch (error) {
            this.view.showError1(`Error al cargar usuarios: ${error.message}`);
            console.error('Error en handleListUsers:', error);
        }
    }

    // ========== EJERCICIO 2: BUSCAR USUARIO ==========
    async handleSearchUser() {
        const idInput = this.view.getSearchId();
        
        // Validar que el ID no esté vacío
        if (!idInput) {
            this.view.showError2('Por favor, ingresa un ID de usuario');
            return;
        }

        try {
            this.view.showLoading2();
            this.view.hideError2();
            
            // Validar que el ID sea numérico
            const userId = this.model.validateId(idInput);
            
            // Buscar el usuario
            const user = await this.model.getUserById(userId);
            
            // Mostrar el usuario encontrado
            this.view.showUser(user);
            this.view.hideLoading2();
            
        } catch (error) {
            this.view.showError2(`Error: ${error.message}`);
            console.error('Error en handleSearchUser:', error);
        }
    }

    // ========== EJERCICIO 3: CREAR PUBLICACIÓN ==========
    async handleCreatePost() {
        try {
            this.view.showLoading3();
            this.view.hideError3();
            
            // Obtener datos del formulario
            const formData = this.view.getPostFormData();
            
            // Validar campos
            if (!formData.title || !formData.body || !formData.userId) {
                throw new Error('Todos los campos son obligatorios');
            }
            
            if (formData.userId < 1 || formData.userId > 10) {
                throw new Error('El ID del usuario debe estar entre 1 y 10');
            }
            
            // Crear la publicación
            const result = await this.model.createPost(formData);
            
            // Mostrar mensaje de éxito con la respuesta del servidor
            this.view.showPostResult(result);
            this.view.hideLoading3();
            
        } catch (error) {
            this.view.showError3(`Error al crear publicación: ${error.message}`);
            console.error('Error en handleCreatePost:', error);
        }
    }
}