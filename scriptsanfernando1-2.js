document.addEventListener("DOMContentLoaded", () => {
    // Selección de elementos del DOM
    const photoGallery = document.querySelector(".photo-gallery");
    const maintenanceGallery = document.querySelector(".maintenance-gallery");
    const filterContainer = document.querySelector(".filters");
    const sectionTitle = document.querySelector(".section-title"); 
    const maintenanceTitle = document.querySelector(".maintenance-title"); 
    
    const videoGallery = document.querySelector(".video-gallery");
    const videoTitle = document.querySelector(".video-title"); 

    // Referencia al modal de pantalla completa existente en el HTML
    const fullscreenContainer = document.getElementById("fullscreen-container");
    const closeFullscreen = document.getElementById("close-fullscreen");
    const fullscreenImg = document.getElementById("fullscreen-img");
    
    // =========================================================
    // FOTOS GENERALES (TORRES): Tramo San Fernando I - San Fernando II
    // =========================================================
    const photos = [
        // Ejemplo de estructura para Semana 1:
         { src: "imagenes/san_fernando1-2/torre1-a.jpeg", description: "Torre 1 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre1.jpeg", description: "Torre 1", week: 1 },
         { src: "imagenes/san_fernando1-2/torre2-a.jpeg", description: "Torre 2 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre2.jpeg", description: "Torre 2", week: 1 },
         { src: "imagenes/san_fernando1-2/torre3-a.jpeg", description: "Torre 3 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre3.jpeg", description: "Torre 3", week: 1 },
         { src: "imagenes/san_fernando1-2/torre4-a.jpeg", description: "Torre 4 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre4.jpeg", description: "Torre 4", week: 1 },
         { src: "imagenes/san_fernando1-2/torre5-a.jpeg", description: "Torre 5 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre5.jpeg", description: "Torre 5", week: 1 },

          { src: "imagenes/san_fernando1-2/torre6-a.jpeg", description: "Torre 6 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre6.jpeg", description: "Torre 6", week: 1 },
         { src: "imagenes/san_fernando1-2/torre7-a.jpeg", description: "Torre 7 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre7.jpeg", description: "Torre 7", week: 1 },
         { src: "imagenes/san_fernando1-2/torre8-a.jpeg", description: "Torre 8 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre8.jpeg", description: "Torre 8", week: 1 },
         { src: "imagenes/san_fernando1-2/torre9-a.jpeg", description: "Torre 9 Antes", week: 1 },
         { src: "imagenes/san_fernando1-2/torre9.jpeg", description: "Torre 9", week: 1 },
    
         // Nuevas imágenes agregadas:
            { src: "imagenes/san_fernando1-2/torre10-a.jpeg", description: "Torre 10 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre10.jpeg", description: "Torre 10", week: 1 },
            { src: "imagenes/san_fernando1-2/torre11-a.jpeg", description: "Torre 11 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre11.jpeg", description: "Torre 11", week: 1 },
            { src: "imagenes/san_fernando1-2/torre12-a.jpeg", description: "Torre 12 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre12.jpeg", description: "Torre 12", week: 1 },
            { src: "imagenes/san_fernando1-2/torre13-a.jpeg", description: "Torre 13 Antes", week: 1 },

           { src: "imagenes/san_fernando1-2/torre14.jpeg", description: "Torre 14", week: 1 },
            { src: "imagenes/san_fernando1-2/torre15-a.jpeg", description: "Torre 15 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre15.jpeg", description: "Torre 15", week: 1 },
            { src: "imagenes/san_fernando1-2/torre16-a.jpeg", description: "Torre 16 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre16.jpeg", description: "Torre 16", week: 1 },
            { src: "imagenes/san_fernando1-2/torre17-a.jpeg", description: "Torre 17 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre18-a.jpeg", description: "Torre 18 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre18.jpeg", description: "Torre 18", week: 1 },
            { src: "imagenes/san_fernando1-2/torre19-a.jpeg", description: "Torre 19 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre19.jpeg", description: "Torre 19", week: 1 },
            { src: "imagenes/san_fernando1-2/torre20.jpeg", description: "Torre 20", week: 1 },
            { src: "imagenes/san_fernando1-2/torre21.jpeg", description: "Torre 21", week: 1 },
            { src: "imagenes/san_fernando1-2/torre22-a.jpeg", description: "Torre 22 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre22.jpeg", description: "Torre 22", week: 1 },
            { src: "imagenes/san_fernando1-2/torre23-a.jpeg", description: "Torre 23 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre23.jpeg", description: "Torre 23", week: 1 },
            { src: "imagenes/san_fernando1-2/torre24-a.jpeg", description: "Torre 24 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre24.jpeg", description: "Torre 24", week: 1 },
            { src: "imagenes/san_fernando1-2/torre25-a.jpeg", description: "Torre 25 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre25.jpeg", description: "Torre 25", week: 1 },
            { src: "imagenes/san_fernando1-2/torre26-a.jpeg", description: "Torre 26 Antes", week: 1 },
            { src: "imagenes/san_fernando1-2/torre26.jpeg", description: "Torre 26", week: 1 },


    ];

    // =========================================================
    // FOTOS MANTENIMIENTO (VANOS): Tramo San Fernando I - San Fernando II
    // =========================================================
    const maintenancePhotos = [
        // Ejemplo de estructura para Semana 1:
         { src: "imagenes/san_fernando1-2/tramo3-4.jpeg", description: "Vano 3-4", week: 1 },
         { src: "imagenes/san_fernando1-2/tramo4-5.jpeg", description: "Vano 4-5", week: 1 },
         { src: "imagenes/san_fernando1-2/tramo6-7.jpeg", description: "Vano 6-7", week: 1 },
         { src: "imagenes/san_fernando1-2/tramo7-8.jpeg", description: "Vano 7-8", week: 1 },
         { src: "imagenes/san_fernando1-2/tramo14-15.jpeg", description: "Vano 14-15", week: 1 },
    ];

    // =========================================================
    // VIDEOS: Tramo San Fernando I - San Fernando II
    // =========================================================
    const videos = [
        // Ejemplo de estructura para Semana 1:
         { src: "videos/San_Fernando1-2/videoTorre1.mp4", description: "Video Limpieza Torre 1", week: 1 },
         { src: "videos/San_Fernando1-2/videoTorre2.mp4", description: "Video Limpieza Torre 2", week: 1 },
         { src: "videos/San_Fernando1-2/videoTorre21.mp4", description: "Video Limpieza Torre 22", week: 1 },


    ];

    // Generar los botones de filtro dinámicamente
    const weeks = [...new Set([...photos.map(photo => photo.week), ...maintenancePhotos.map(photo => photo.week)])];

    const createFilterButtons = () => {
        if (weeks.length === 0) return;

        const allButton = document.createElement("button");
        allButton.textContent = "Todas las Semanas";
        allButton.setAttribute("data-week", "all");
        filterContainer.appendChild(allButton);

        const sortedWeeks = weeks.sort((a, b) => a - b);

        sortedWeeks.forEach(week => {
            const button = document.createElement("button");
            button.textContent = `Semana ${week}`;
            button.setAttribute("data-week", week);

            if (week >= 10) {
                button.classList.add("reinicio");
            }

            filterContainer.appendChild(button);
        });
    };

    // Renderizar videos filtrados por semana
    const renderVideos = (week) => {
        videoGallery.innerHTML = ""; 
        const filteredVideos = week === "all" ? videos : videos.filter(video => video.week === parseInt(week));

        if (filteredVideos.length === 0) {
            videoGallery.innerHTML = videos.length === 0 
                ? "<p>Aún no hay videos cargados para este tramo.</p>" 
                : "<p>No hay videos para esta semana.</p>";
        } else {
            filteredVideos.forEach(video => {
                const videoItem = document.createElement("div");
                videoItem.classList.add("video-item");

                const vid = document.createElement("video");
                vid.controls = true;
                vid.src = video.src;

                const desc = document.createElement("p");
                desc.textContent = video.description;

                videoItem.appendChild(vid);
                videoItem.appendChild(desc);
                videoGallery.appendChild(videoItem);
            });
        }
    };

    // Renderizar fotos generales
    const renderPhotos = (week) => {
        photoGallery.innerHTML = ""; 
        const filteredPhotos = week === "all" ? photos : photos.filter(photo => photo.week === parseInt(week));

        if (filteredPhotos.length === 0) {
            photoGallery.innerHTML = photos.length === 0 
                ? "<p>Aún no hay fotos de torres cargadas para este tramo.</p>" 
                : "<p>No hay fotos para esta semana.</p>";
        } else {
            filteredPhotos.forEach(photo => {
                const photoItem = document.createElement("div");
                photoItem.classList.add("photo-item");

                const img = document.createElement("img");
                img.src = photo.src;
                img.alt = photo.description;

                const desc = document.createElement("p");
                desc.textContent = photo.description;

                photoItem.appendChild(img);
                photoItem.appendChild(desc);
                photoGallery.appendChild(photoItem);

                img.addEventListener("click", () => {
                    fullscreenImg.src = img.src;
                    fullscreenImg.alt = img.alt;
                    fullscreenContainer.classList.remove("hidden");
                });
            });
        }
    };

    // Renderizar fotos de mantenimiento
    const renderMaintenancePhotos = (week) => {
        maintenanceGallery.innerHTML = ""; 
        const filteredMaintenancePhotos = week === "all" ? maintenancePhotos : maintenancePhotos.filter(photo => photo.week === parseInt(week));

        if (filteredMaintenancePhotos.length === 0) {
            maintenanceGallery.innerHTML = maintenancePhotos.length === 0 
                ? "<p>Aún no hay fotos de vanos cargadas para este tramo.</p>" 
                : "<p>No hay fotos de mantenimiento para esta semana.</p>";
        } else {
            filteredMaintenancePhotos.forEach(photo => {
                const maintenanceItem = document.createElement("div");
                maintenanceItem.classList.add("maintenance-item");

                const img = document.createElement("img");
                img.src = photo.src;
                img.alt = photo.description;

                const desc = document.createElement("p");
                desc.textContent = photo.description;

                maintenanceItem.appendChild(img);
                maintenanceItem.appendChild(desc);
                maintenanceGallery.appendChild(maintenanceItem);

                img.addEventListener("click", () => {
                    fullscreenImg.src = img.src;
                    fullscreenImg.alt = img.alt;
                    fullscreenContainer.classList.remove("hidden");
                });
            });
        }
    };

    // Actualizar títulos dinámicos
    const updateTitles = (week) => {
        sectionTitle.textContent = week === "all" ? "Todas las Semanas - por Torres" : `Semana ${week} - Limpieza por Torres`;
        maintenanceTitle.textContent = week === "all" ? "Todas las Semanas - Mantenimiento" : `Semana ${week} - Mantenimiento`;
        videoTitle.textContent = week === "all" ? "Todas las Semanas - Videos" : `Semana ${week} - Videos`;
    };

    // Manejador del clic en los botones de filtro
    const handleFilterClick = (e) => {
        const week = e.target.getAttribute("data-week");
        updateTitles(week);
        renderPhotos(week);
        renderVideos(week);
        renderMaintenancePhotos(week);
    };

    // Inicializar eventos de botones
    const addFilterEventListeners = () => {
        const filterButtons = document.querySelectorAll(".filters button");
        filterButtons.forEach(button => {
            button.addEventListener("click", handleFilterClick);
        });
    };

    if (closeFullscreen && fullscreenContainer) {
        closeFullscreen.addEventListener("click", () => {
            fullscreenContainer.classList.add("hidden");
            fullscreenImg.src = "";
        });

        fullscreenContainer.addEventListener("click", (e) => {
            if (e.target === fullscreenContainer) {
                fullscreenContainer.classList.add("hidden");
                fullscreenImg.src = "";
            }
        });
    }

    // Inicializar la funcionalidad
    createFilterButtons();
    updateTitles("all"); 
    renderPhotos("all"); 
    renderMaintenancePhotos("all"); 
    addFilterEventListeners(); 
    renderVideos("all");
});