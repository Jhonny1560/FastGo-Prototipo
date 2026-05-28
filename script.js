document.addEventListener("DOMContentLoaded", () => {
    // Referencias de Pantallas
    const screenLogin = document.getElementById("screen-login");
    const screenProducts = document.getElementById("screen-products");
    const screenConfirm = document.getElementById("screen-confirm");

    // Botones y Controles
    const btnLogin = document.getElementById("btn-login");
    const btnOrder = document.getElementById("btn-order");
    const btnRestart = document.getElementById("btn-restart");
    const usernameInput = document.getElementById("username");
    const inputGroup = usernameInput.parentElement;
    const errorMessage = inputGroup.querySelector(".message");

    // Función de Navegación con animaciones fluidas 
    function changeScreen(currentScreen, nextScreen) {
        currentScreen.classList.remove("active");
        setTimeout(() => {
            nextScreen.classList.add("active");
        }, 150); 
    }

    // 1. Validación e Interacción del Formulario
    btnLogin.addEventListener("click", () => {
        const val = usernameInput.value.trim();

        if (val === "") {
            inputGroup.classList.remove("success");
            inputGroup.classList.add("error");
            errorMessage.textContent = "El campo no puede estar vacío";
        } else if (val.length < 4) {
            inputGroup.classList.remove("success");
            inputGroup.classList.add("error");
            errorMessage.textContent = "Mínimo 4 caracteres";
        } else {
            inputGroup.classList.remove("error");
            inputGroup.classList.add("success");
            
            setTimeout(() => {
                changeScreen(screenLogin, screenProducts);
            }, 400); 
        }
    });

    // Limpia el estado de error mientras el usuario vuelve a escribir
    usernameInput.addEventListener("input", () => {
        if(inputGroup.classList.contains("error")) {
            inputGroup.classList.remove("error");
        }
    });

    // 2. Microinteracción: Alternar Estado "Like"
    const btnLike = document.querySelector(".btn-like");
    btnLike.addEventListener("click", () => {
        btnLike.classList.toggle("liked");
    });

    // 3. Flujo hacia Pantalla 3 (Confirmación)
    btnOrder.addEventListener("click", () => {
        changeScreen(screenProducts, screenConfirm);
    });

    // 4. Reiniciar prototipo completo
    btnRestart.addEventListener("click", () => {
        usernameInput.value = "";
        inputGroup.classList.remove("success", "error");
        btnLike.classList.remove("liked");
        
        changeScreen(screenConfirm, screenLogin);
    });
});