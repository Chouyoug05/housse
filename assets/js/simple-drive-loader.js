/**
 * Chargement simple des projets depuis un fichier JSON
 * Convertit automatiquement les liens Google Drive en liens directs
 */

// Convertir un lien Google Drive en lien direct
function convertDriveLink(link) {
  if (!link || typeof link !== 'string') return link;
  
  // Si c'est déjà un lien direct, le retourner
  if (link.includes('drive.google.com/uc?export=view')) {
    return link;
  }
  
  // Extraire l'ID du fichier depuis différents formats
  let fileId = '';
  
  // Format 1: https://drive.google.com/file/d/FILE_ID/view
  const match1 = link.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match1) {
    fileId = match1[1];
  }
  
  // Format 2: https://drive.google.com/open?id=FILE_ID
  const match2 = link.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match2) {
    fileId = match2[1];
  }
  
  // Format 3: L'ID seul
  if (!match1 && !match2 && link.length < 50 && /^[a-zA-Z0-9_-]+$/.test(link)) {
    fileId = link;
  }
  
  if (!fileId) {
    console.warn('Impossible de convertir le lien Google Drive:', link);
    return link;
  }
  
  // Retourner le lien direct
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

// Charger les projets depuis le fichier JSON
async function loadProjectsFromJSON() {
  try {
    // Vérifier si on est en mode file:// (pas de serveur local)
    if (window.location.protocol === 'file:') {
      console.info('Mode file:// détecté. Le chargement JSON nécessite un serveur local.');
      console.info('Pour tester, utilisez un serveur local (ex: python -m http.server ou Live Server)');
      console.info('Les projets existants dans le HTML seront conservés.');
      return;
    }
    
    const response = await fetch('assets/data/projects.json');
    if (!response.ok) {
      console.warn('Fichier projects.json non trouvé ou inaccessible');
      return;
    }
    
    const data = await response.json();
    const projects = data.projects || [];
    
    if (projects.length === 0) {
      console.warn('Aucun projet dans le fichier JSON');
      return;
    }
    
    // Filtrer les projets actifs et trier par ordre
    const activeProjects = projects
      .filter(p => p.active !== false)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    
    // Remplacer le contenu de la section portfolio
    const portfolioSection = document.querySelector('#portfolio .row.g-4');
    if (!portfolioSection) {
      console.warn('Section portfolio non trouvée');
      return;
    }
    
    let html = '';
    activeProjects.forEach((project, index) => {
      // Vérifier si les liens sont valides (pas des placeholders)
      const beforeImageRaw = project.beforeImage || '';
      const afterImageRaw = project.afterImage || '';
      
      // Ne convertir que si c'est un vrai lien (pas un placeholder)
      const beforeImage = (beforeImageRaw && !beforeImageRaw.includes('COLLEZ_ICI')) 
        ? convertDriveLink(beforeImageRaw) 
        : '';
      const afterImage = (afterImageRaw && !afterImageRaw.includes('COLLEZ_ICI')) 
        ? convertDriveLink(afterImageRaw) 
        : '';
      
      // Placeholder SVG inline si pas d'image
      const placeholderSvg = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vbiBkaXNwb25pYmxlPC90ZXh0Pjwvc3ZnPg==';
      
      html += `
        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${(index % 6 + 1) * 100}">
          <div class="stack-card">
            <figure class="stack-media">
              <div class="before-after-container">
                <div class="before-after-wrapper">
                  <img class="before-image" src="${beforeImage || placeholderSvg}" alt="Avant - ${project.title}" onerror="this.src='${placeholderSvg}'">
                  <img class="after-image" src="${afterImage || placeholderSvg}" alt="Après - ${project.title}" onerror="this.src='${placeholderSvg}'">
                  <div class="slider-handle">
                    <div class="slider-line"></div>
                    <div class="slider-button">
                      <i class="bi bi-arrows-expand"></i>
                    </div>
                  </div>
                  <div class="before-label">Avant</div>
                  <div class="after-label">Après</div>
                </div>
              </div>
              <figcaption>
                <span class="chip ${project.tag || 'new'}">${project.tagLabel || 'Nouveau'}</span>
              </figcaption>
            </figure>
            <div class="stack-body">
              <h5><a href="#">${project.title || 'Sans titre'}</a></h5>
              <div class="stack-loc">
                <i class="bi bi-geo-alt"></i>
                <span>${project.location || 'Non spécifié'}</span>
              </div>
              ${project.features && project.features.length > 0 ? `
                <ul class="stack-specs">
                  ${project.features.map(f => `<li><i class="bi bi-check-circle"></i> ${f}</li>`).join('')}
                </ul>
              ` : ''}
              <div class="stack-foot">
                <span class="stack-price">Projet terminé</span>
              </div>
            </div>
          </div>
        </div>
      `;
    });
    
    portfolioSection.innerHTML = html;
    
    // Réinitialiser les sliders before/after
    if (typeof initBeforeAfterSliders === 'function') {
      initBeforeAfterSliders();
    } else if (window.initBeforeAfterSliders) {
      window.initBeforeAfterSliders();
    }
    
    console.log(`${activeProjects.length} projets chargés depuis Google Drive`);
    
  } catch (error) {
    console.error('Erreur chargement projets:', error);
  }
}

// Charger au démarrage
document.addEventListener('DOMContentLoaded', () => {
  // Attendre un peu pour que le DOM soit complètement chargé
  setTimeout(() => {
    loadProjectsFromJSON();
  }, 100);
});

