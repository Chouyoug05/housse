/**
 * Menu Mobile - SOLUTION RADICALE
 * Déplace le menu en dehors du header pour éviter les problèmes de stacking
 */

(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    
    const burgerBtn = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('#navmenu > ul');
    const dropdowns = document.querySelectorAll('.dropdown');
    
    if (!burgerBtn || !navMenu) {
      console.error('Menu mobile: éléments manquants');
      return;
    }
    
    // Créer un conteneur pour le menu mobile (en dehors du header)
    let mobileMenuContainer = document.getElementById('mobile-menu-container');
    if (!mobileMenuContainer) {
      mobileMenuContainer = document.createElement('div');
      mobileMenuContainer.id = 'mobile-menu-container';
      document.body.appendChild(mobileMenuContainer);
    }
    
    // Cloner le menu pour le mobile
    let mobileMenuClone = navMenu.cloneNode(true);
    mobileMenuClone.id = 'mobile-menu-clone';
    mobileMenuContainer.appendChild(mobileMenuClone);
    
    // Fonction pour ouvrir/fermer le menu
    function toggleMenu() {
      const body = document.body;
      const isActive = body.classList.contains('mobile-nav-active');
      
      if (isActive) {
        // FERMER
        body.classList.remove('mobile-nav-active');
        burgerBtn.classList.remove('bi-x');
        burgerBtn.classList.add('bi-list');
        mobileMenuContainer.style.display = 'none';
      } else {
        // OUVRIR
        body.classList.add('mobile-nav-active');
        burgerBtn.classList.remove('bi-list');
        burgerBtn.classList.add('bi-x');
        mobileMenuContainer.style.display = 'block';
        
        // Mettre à jour le clone avec le contenu actuel
        mobileMenuClone.innerHTML = navMenu.innerHTML;
        // Réattacher les event listeners
        attachDropdownListeners();
        attachLinkListeners();
      }
    }
    
    // Fonction pour toggle dropdown
    function toggleDropdown(dropdown) {
      const isActive = dropdown.classList.contains('active');
      
      dropdowns.forEach(function(item) {
        if (item !== dropdown) {
          item.classList.remove('active');
        }
      });
      
      if (isActive) {
        dropdown.classList.remove('active');
      } else {
        dropdown.classList.add('active');
      }
    }
    
    // Attacher les listeners pour les dropdowns
    function attachDropdownListeners() {
      const clonedDropdowns = mobileMenuClone.querySelectorAll('.dropdown');
      
      clonedDropdowns.forEach(function(dropdown) {
        // Utiliser querySelector avec un sélecteur valide
        const link = dropdown.querySelector('a:first-child');
        const arrow = dropdown.querySelector('.toggle-dropdown');
        
        if (link) {
          link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleDropdown(dropdown);
          });
        }
        
        if (arrow) {
          arrow.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleDropdown(dropdown);
          });
        }
      });
    }
    
    // Attacher les listeners pour les liens
    function attachLinkListeners() {
      const links = mobileMenuClone.querySelectorAll('a');
      
      links.forEach(function(link) {
        // Ne pas fermer si c'est un lien dropdown parent ou un lien dans dropdown ul
        const isDropdownParent = link.closest('.dropdown') && link.parentElement.classList.contains('dropdown');
        const isDropdownChild = link.closest('.dropdown ul');
        
        if (!isDropdownParent && !isDropdownChild) {
          link.addEventListener('click', function() {
            if (window.innerWidth <= 1199) {
              document.body.classList.remove('mobile-nav-active');
              burgerBtn.classList.remove('bi-x');
              burgerBtn.classList.add('bi-list');
              mobileMenuContainer.style.display = 'none';
            }
          });
        }
      });
    }
    
    // Event: Clic sur le burger
    burgerBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      toggleMenu();
    });
    
    // Event: Fermer en cliquant sur le fond sombre
    mobileMenuContainer.addEventListener('click', function(e) {
      if (window.innerWidth <= 1199) {
        // Si on clique directement sur le container (fond sombre), fermer
        if (e.target === mobileMenuContainer || e.target === mobileMenuContainer.firstElementChild) {
          document.body.classList.remove('mobile-nav-active');
          burgerBtn.classList.remove('bi-x');
          burgerBtn.classList.add('bi-list');
          mobileMenuContainer.style.display = 'none';
        }
      }
    });
    
    // Event: Fermer avec la touche Escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && document.body.classList.contains('mobile-nav-active')) {
        document.body.classList.remove('mobile-nav-active');
        burgerBtn.classList.remove('bi-x');
        burgerBtn.classList.add('bi-list');
        mobileMenuContainer.style.display = 'none';
      }
    });
    
  });
  
})();
