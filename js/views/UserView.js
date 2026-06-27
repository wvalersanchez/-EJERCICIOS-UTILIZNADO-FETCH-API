// Vista: Maneja toda la interfaz de usuario y el DOM
export class UserView {
    constructor() {
        // Ejercicio 1: Elementos de listar usuarios
        this.usersBody = document.getElementById('usersBody');
        this.usersTable = document.getElementById('usersTable');
        this.noUsersMessage = document.getElementById('noUsersMessage');
        this.loading1 = document.getElementById('loading1');
        this.error1 = document.getElementById('error1');
        this.btnListUsers = document.getElementById('btnListUsers');

        // Ejercicio 2: Elementos de buscar usuario
        this.userIdInput = document.getElementById('userIdInput');
        this.btnSearchUser = document.getElementById('btnSearchUser');
        this.btnClearSearch = document.getElementById('btnClearSearch');
        this.userResult = document.getElementById('userResult');
        this.loading2 = document.getElementById('loading2');
        this.error2 = document.getElementById('error2');
        this.userResultId = document.getElementById('userResultId');
        this.userResultName = document.getElementById('userResultName');
        this.userResultEmail = document.getElementById('userResultEmail');
        this.userResultPhone = document.getElementById('userResultPhone');
        this.userResultCity = document.getElementById('userResultCity');
        this.userResultCompany = document.getElementById('userResultCompany');

        // Ejercicio 3: Elementos de crear publicación
        this.postForm = document.getElementById('postForm');
        this.postTitle = document.getElementById('postTitle');
        this.postBody = document.getElementById('postBody');
        this.postUserId = document.getElementById('postUserId');
        this.postResult = document.getElementById('postResult');
        this.postResultId = document.getElementById('postResultId');
        this.postResultTitle = document.getElementById('postResultTitle');
        this.postResultBody = document.getElementById('postResultBody');
        this.postResultUserId = document.getElementById('postResultUserId');
        this.loading3 = document.getElementById('loading3');
        this.error3 = document.getElementById('error3');
    }

    // ========== EJERCICIO 1: LISTAR USUARIOS ==========
    
    renderUsers(users) {
        if (!users || users.length === 0) {
            this.usersTable.style.display = 'none';
            this.noUsersMessage.style.display = 'block';
            return;
        }

        this.noUsersMessage.style.display = 'none';
        this.usersTable.style.display = 'table';
        
        this.usersBody.innerHTML = users.map(user => `
            <tr>
                <td><strong>${user.id}</strong></td>
                <td>${user.name}</td>
                <td><a href="mailto:${user.email}">${user.email}</a></td>
                <td>${user.address?.city || 'No especificada'}</td>
            </tr>
        `).join('');
    }

    showLoading1() {
        this.loading1.style.display = 'block';
        this.error1.style.display = 'none';
        this.usersTable.style.display = 'none';
        this.noUsersMessage.style.display = 'none';
        this.btnListUsers.disabled = true;
    }

    hideLoading1() {
        this.loading1.style.display = 'none';
        this.btnListUsers.disabled = false;
    }

    showError1(message) {
        this.error1.textContent = message;
        this.error1.style.display = 'block';
        this.hideLoading1();
    }

    hideError1() {
        this.error1.style.display = 'none';
    }

    // ========== EJERCICIO 2: BUSCAR USUARIO ==========
    
    showUser(user) {
        this.userResultId.textContent = user.id;
        this.userResultName.textContent = user.name;
        this.userResultEmail.textContent = user.email;
        this.userResultPhone.textContent = user.phone || 'No especificado';
        this.userResultCity.textContent = user.address?.city || 'No especificada';
        this.userResultCompany.textContent = user.company?.name || 'No especificada';
        this.userResult.style.display = 'block';
    }

    hideUserResult() {
        this.userResult.style.display = 'none';
    }

    clearSearchInput() {
        this.userIdInput.value = '';
        this.hideUserResult();
        this.hideError2();
    }

    getSearchId() {
        return this.userIdInput.value.trim();
    }

    showLoading2() {
        this.loading2.style.display = 'block';
        this.error2.style.display = 'none';
        this.userResult.style.display = 'none';
        this.btnSearchUser.disabled = true;
    }

    hideLoading2() {
        this.loading2.style.display = 'none';
        this.btnSearchUser.disabled = false;
    }

    showError2(message) {
        this.error2.textContent = message;
        this.error2.style.display = 'block';
        this.hideLoading2();
        this.userResult.style.display = 'none';
    }

    hideError2() {
        this.error2.style.display = 'none';
    }

    // ========== EJERCICIO 3: CREAR PUBLICACIÓN ==========
    
    getPostFormData() {
        return {
            title: this.postTitle.value.trim(),
            body: this.postBody.value.trim(),
            userId: parseInt(this.postUserId.value.trim())
        };
    }

    showPostResult(post) {
        this.postResultId.textContent = post.id;
        this.postResultTitle.textContent = post.title;
        this.postResultBody.textContent = post.body;
        this.postResultUserId.textContent = post.userId;
        this.postResult.style.display = 'block';
        this.postForm.reset();
    }

    clearPostResult() {
        this.postResult.style.display = 'none';
    }

    showLoading3() {
        this.loading3.style.display = 'block';
        this.error3.style.display = 'none';
        this.postResult.style.display = 'none';
        document.querySelector('#exercise3 button[type="submit"]').disabled = true;
    }

    hideLoading3() {
        this.loading3.style.display = 'none';
        document.querySelector('#exercise3 button[type="submit"]').disabled = false;
    }

    showError3(message) {
        this.error3.textContent = message;
        this.error3.style.display = 'block';
        this.hideLoading3();
        this.postResult.style.display = 'none';
    }

    hideError3() {
        this.error3.style.display = 'none';
    }
}