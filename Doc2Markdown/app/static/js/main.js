document.addEventListener("DOMContentLoaded", () => {
    // Lógica para cerrar sesión
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", async (e) => {
            e.preventDefault();
            
            // Llamar a la API de logout para borrar la cookie
            const response = await fetch("/api/users/logout", {
                method: "POST"
            });

            if (response.ok) {
                // También borramos el token de localStorage por si acaso quedó algo
                localStorage.removeItem("access_token");
                // Redirigir al usuario al login
                window.location.href = "/login";
            } else {
                alert("Error al cerrar sesión.");
            }
        });
    }
});
