// Chatbot Devis Widget
(function() {
  'use strict';

  // Services disponibles
  const services = [
    'Cuisine',
    'Salle de bain',
    'Isolation',
    'VMC',
    'Électricité',
    'Revêtements'
  ];

  // État du chatbot
  let currentStep = 1;
  const totalSteps = 5;
  let formData = {
    projectType: '',
    services: [],
    projectInfo: {
      description: '',
      surface: '',
      budget: '',
      timeline: ''
    },
    contact: {
      name: '',
      email: '',
      phone: '',
      address: ''
    },
    deliveryMethod: '' // 'email' ou 'whatsapp'
  };

  // Créer la structure HTML du chatbot
  function createChatbotHTML() {
    const container = document.getElementById('chatbot-widget-container');
    if (!container) return;

    container.innerHTML = `
      <div class="chatbot-widget">
        <a href="tel:0752721304" class="phone-button" aria-label="Appeler">
          <i class="bi bi-telephone-fill"></i>
        </a>
        <button class="chatbot-toggle" id="chatbot-toggle" aria-label="Ouvrir le chatbot">
          <i class="bi bi-chat-dots"></i>
          <i class="bi bi-x"></i>
        </button>
        
        <div class="chatbot-container" id="chatbot-container">
          <div class="chatbot-header">
            <h3>
              <i class="bi bi-clipboard-check"></i>
              Demande de Devis
            </h3>
            <button class="close-btn" id="chatbot-close" aria-label="Fermer">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
          
          <div class="chatbot-body">
            <div class="chatbot-progress">
              <div class="chatbot-step-indicator">
                ${Array.from({ length: totalSteps }, (_, i) => `
                  <div class="chatbot-step-circle ${i + 1 === currentStep ? 'active' : 'inactive'}" data-step="${i + 1}">
                    ${i + 1}
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Étape 1: Type de projet -->
            <div class="chatbot-step ${currentStep === 1 ? 'active' : ''}" id="step-1">
              <h3 class="chatbot-step-title">Comment pouvons-nous vous aider ?</h3>
              <div class="chatbot-option-cards">
                <div class="chatbot-option-card" data-value="renovation">
                  <i class="bi bi-hammer icon"></i>
                  <p class="text">Je souhaite rénover</p>
                </div>
                <div class="chatbot-option-card" data-value="reparation">
                  <i class="bi bi-tools icon"></i>
                  <p class="text">Je souhaite réparer</p>
                </div>
                <div class="chatbot-option-card" data-value="installation">
                  <i class="bi bi-gear icon"></i>
                  <p class="text">Je souhaite installer</p>
                </div>
              </div>
              <div class="chatbot-navigation">
                <div></div>
                <button class="chatbot-btn chatbot-btn-next" id="next-step-1" disabled>
                  Suivant <i class="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>

            <!-- Étape 2: Services -->
            <div class="chatbot-step ${currentStep === 2 ? 'active' : ''}" id="step-2">
              <h3 class="chatbot-step-title">Quels services vous intéressent ?</h3>
              <div class="chatbot-service-checkboxes">
                ${services.map(service => `
                  <div class="chatbot-service-checkbox">
                    <input type="checkbox" id="service-${service.toLowerCase().replace(/\s+/g, '-')}" value="${service}">
                    <label for="service-${service.toLowerCase().replace(/\s+/g, '-')}">${service}</label>
                  </div>
                `).join('')}
              </div>
              <div class="chatbot-navigation">
                <button class="chatbot-btn chatbot-btn-prev" id="prev-step-2">
                  <i class="bi bi-arrow-left"></i> Précédent
                </button>
                <button class="chatbot-btn chatbot-btn-next" id="next-step-2" disabled>
                  Suivant <i class="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>

            <!-- Étape 3: Informations du projet -->
            <div class="chatbot-step ${currentStep === 3 ? 'active' : ''}" id="step-3">
              <h3 class="chatbot-step-title">Informations du projet</h3>
              <div class="chatbot-form-group">
                <label for="chatbot-description">Description du projet</label>
                <textarea id="chatbot-description" rows="3" placeholder="Décrivez votre projet..."></textarea>
              </div>
              <div class="chatbot-form-group">
                <label for="chatbot-surface">Surface (m²)</label>
                <input type="number" id="chatbot-surface" placeholder="Ex: 50">
              </div>
              <div class="chatbot-form-group">
                <label for="chatbot-budget">Budget estimé (€)</label>
                <input type="number" id="chatbot-budget" placeholder="Ex: 10000">
              </div>
              <div class="chatbot-form-group">
                <label for="chatbot-timeline">Délai souhaité</label>
                <select id="chatbot-timeline">
                  <option value="">Sélectionnez...</option>
                  <option value="urgent">Urgent (sous 1 mois)</option>
                  <option value="1-3">1 à 3 mois</option>
                  <option value="3-6">3 à 6 mois</option>
                  <option value="6+">Plus de 6 mois</option>
                </select>
              </div>
              <div class="chatbot-navigation">
                <button class="chatbot-btn chatbot-btn-prev" id="prev-step-3">
                  <i class="bi bi-arrow-left"></i> Précédent
                </button>
                <button class="chatbot-btn chatbot-btn-next" id="next-step-3">
                  Suivant <i class="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>

            <!-- Étape 4: Coordonnées -->
            <div class="chatbot-step ${currentStep === 4 ? 'active' : ''}" id="step-4">
              <h3 class="chatbot-step-title">Vos coordonnées</h3>
              <div class="chatbot-form-group">
                <label for="chatbot-name">Nom complet *</label>
                <input type="text" id="chatbot-name" placeholder="Votre nom" required>
              </div>
              <div class="chatbot-form-group">
                <label for="chatbot-email">Email *</label>
                <input type="email" id="chatbot-email" placeholder="votre@email.com" required>
              </div>
              <div class="chatbot-form-group">
                <label for="chatbot-phone">Téléphone *</label>
                <input type="tel" id="chatbot-phone" placeholder="06 12 34 56 78" required>
              </div>
              <div class="chatbot-form-group">
                <label for="chatbot-address">Adresse</label>
                <input type="text" id="chatbot-address" placeholder="Votre adresse">
              </div>
              <div class="chatbot-navigation">
                <button class="chatbot-btn chatbot-btn-prev" id="prev-step-4">
                  <i class="bi bi-arrow-left"></i> Précédent
                </button>
                <button class="chatbot-btn chatbot-btn-next" id="next-step-4">
                  Suivant <i class="bi bi-arrow-right"></i>
                </button>
              </div>
            </div>

            <!-- Étape 5: Mode de réception -->
            <div class="chatbot-step ${currentStep === 5 ? 'active' : ''}" id="step-5">
              <h3 class="chatbot-step-title">Comment souhaitez-vous recevoir votre devis ?</h3>
              <div class="chatbot-option-cards">
                <div class="chatbot-option-card" data-value="email">
                  <i class="bi bi-envelope-fill icon"></i>
                  <p class="text">Par email</p>
                </div>
                <div class="chatbot-option-card" data-value="whatsapp">
                  <i class="bi bi-chat-dots-fill icon" style="color: #25D366;"></i>
                  <p class="text">Par WhatsApp</p>
                </div>
              </div>
              <div class="chatbot-navigation">
                <button class="chatbot-btn chatbot-btn-prev" id="prev-step-5">
                  <i class="bi bi-arrow-left"></i> Précédent
                </button>
                <button class="chatbot-btn chatbot-btn-next" id="next-step-5" disabled>
                  Envoyer <i class="bi bi-check-lg"></i>
                </button>
              </div>
            </div>

            <!-- Étape 6: Confirmation -->
            <div class="chatbot-step ${currentStep === 6 ? 'active' : ''}" id="step-6">
              <div class="chatbot-confirmation">
                <div class="chatbot-confirmation-icon">
                  <i class="bi bi-check-circle-fill"></i>
                </div>
                <h3>Demande envoyée !</h3>
                <p id="confirmation-message">Merci pour votre demande. Nous vous contacterons dans les plus brefs délais.</p>
                <button class="chatbot-btn chatbot-btn-next" onclick="location.reload()">
                  Nouvelle demande
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Initialiser les événements
    initChatbotEvents();
  }

  // Initialiser les événements
  function initChatbotEvents() {
    const toggle = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const container = document.getElementById('chatbot-container');

    // Toggle chatbot
    if (toggle) {
      toggle.addEventListener('click', toggleChatbot);
    }

    // Fermer chatbot
    if (closeBtn) {
      closeBtn.addEventListener('click', closeChatbot);
    }

    // Étape 1: Sélection du type de projet
    const optionCards = document.querySelectorAll('#step-1 .chatbot-option-card');
    optionCards.forEach(card => {
      card.addEventListener('click', function() {
        optionCards.forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        formData.projectType = this.dataset.value;
        document.getElementById('next-step-1').disabled = false;
      });
    });

    // Étape 2: Services
    const serviceCheckboxes = document.querySelectorAll('#step-2 input[type="checkbox"]');
    serviceCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', function() {
        updateSelectedServices();
        const nextBtn = document.getElementById('next-step-2');
        nextBtn.disabled = formData.services.length === 0;
      });
    });

    // Étape 5: Sélection du mode de réception
    const deliveryCards = document.querySelectorAll('#step-5 .chatbot-option-card');
    deliveryCards.forEach(card => {
      card.addEventListener('click', function() {
        deliveryCards.forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        formData.deliveryMethod = this.dataset.value;
        document.getElementById('next-step-5').disabled = false;
      });
    });

    // Navigation
    document.getElementById('next-step-1')?.addEventListener('click', () => goToStep(2));
    document.getElementById('next-step-2')?.addEventListener('click', () => goToStep(3));
    document.getElementById('next-step-3')?.addEventListener('click', () => {
      saveStep3Data();
      goToStep(4);
    });
    document.getElementById('next-step-4')?.addEventListener('click', () => {
      saveStep4Data();
      goToStep(5);
    });
    document.getElementById('next-step-5')?.addEventListener('click', sendDevis);
    document.getElementById('prev-step-2')?.addEventListener('click', () => goToStep(1));
    document.getElementById('prev-step-3')?.addEventListener('click', () => goToStep(2));
    document.getElementById('prev-step-4')?.addEventListener('click', () => goToStep(3));
    document.getElementById('prev-step-5')?.addEventListener('click', () => goToStep(4));
  }

  // Toggle chatbot
  function toggleChatbot() {
    const container = document.getElementById('chatbot-container');
    const toggle = document.getElementById('chatbot-toggle');
    
    if (container && toggle) {
      container.classList.toggle('active');
      toggle.classList.toggle('active');
    }
  }

  // Fermer chatbot
  function closeChatbot() {
    const container = document.getElementById('chatbot-container');
    const toggle = document.getElementById('chatbot-toggle');
    
    if (container && toggle) {
      container.classList.remove('active');
      toggle.classList.remove('active');
    }
  }

  // Aller à une étape
  function goToStep(step) {
    if (step < 1 || step > totalSteps + 1) return;

    // Masquer toutes les étapes
    document.querySelectorAll('.chatbot-step').forEach(stepEl => {
      stepEl.classList.remove('active');
    });

    // Afficher l'étape courante
    const currentStepEl = document.getElementById(`step-${step}`);
    if (currentStepEl) {
      currentStepEl.classList.add('active');
    }

    // Mettre à jour les indicateurs
    document.querySelectorAll('.chatbot-step-circle').forEach((circle, index) => {
      if (index + 1 <= step) {
        circle.classList.remove('inactive');
        circle.classList.add('active');
      } else {
        circle.classList.remove('active');
        circle.classList.add('inactive');
      }
    });

    currentStep = step;
  }

  // Mettre à jour les services sélectionnés
  function updateSelectedServices() {
    formData.services = [];
    document.querySelectorAll('#step-2 input[type="checkbox"]:checked').forEach(checkbox => {
      formData.services.push(checkbox.value);
    });
  }

  // Sauvegarder les données de l'étape 3
  function saveStep3Data() {
    formData.projectInfo = {
      description: document.getElementById('chatbot-description')?.value || '',
      surface: document.getElementById('chatbot-surface')?.value || '',
      budget: document.getElementById('chatbot-budget')?.value || '',
      timeline: document.getElementById('chatbot-timeline')?.value || ''
    };
  }

  // Sauvegarder les données de l'étape 4
  function saveStep4Data() {
    const name = document.getElementById('chatbot-name')?.value;
    const email = document.getElementById('chatbot-email')?.value;
    const phone = document.getElementById('chatbot-phone')?.value;
    const address = document.getElementById('chatbot-address')?.value;

    // Validation
    if (!name || !email || !phone) {
      alert('Veuillez remplir tous les champs obligatoires (nom, email, téléphone).');
      return false;
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Veuillez entrer une adresse email valide.');
      return false;
    }

    // Sauvegarder les coordonnées
    formData.contact = {
      name: name,
      email: email,
      phone: phone,
      address: address || ''
    };

    // Sauvegarder les données du projet
    saveStep3Data();

    return true;
  }

  // Envoyer le devis par email ou WhatsApp
  function sendDevis() {
    if (!formData.deliveryMethod) {
      alert('Veuillez sélectionner un mode de réception.');
      return;
    }

    // Sauvegarder les données de l'étape 4 si pas encore fait
    if (!saveStep4Data()) {
      return;
    }

    // Préparer le message
    const message = formatDevisMessage();

    if (formData.deliveryMethod === 'email') {
      sendByEmail(message);
    } else if (formData.deliveryMethod === 'whatsapp') {
      sendByWhatsApp(message);
    }

    // Afficher la confirmation
    showConfirmation();
  }

  // Formater le message du devis
  function formatDevisMessage() {
    const projectTypeLabels = {
      'renovation': 'Rénover',
      'reparation': 'Réparer',
      'installation': 'Installer'
    };

    const timelineLabels = {
      'urgent': 'Urgent (sous 1 mois)',
      '1-3': '1 à 3 mois',
      '3-6': '3 à 6 mois',
      '6+': 'Plus de 6 mois'
    };

    let message = `Bonjour,\n\n`;
    message += `Je souhaite demander un devis pour les services suivants :\n\n`;
    message += `Type de projet : ${projectTypeLabels[formData.projectType] || formData.projectType}\n`;
    message += `Services : ${formData.services.join(', ')}\n\n`;
    
    if (formData.projectInfo.description) {
      message += `Description : ${formData.projectInfo.description}\n`;
    }
    if (formData.projectInfo.surface) {
      message += `Surface : ${formData.projectInfo.surface} m²\n`;
    }
    if (formData.projectInfo.budget) {
      message += `Budget estimé : ${formData.projectInfo.budget} €\n`;
    }
    if (formData.projectInfo.timeline) {
      message += `Délai souhaité : ${timelineLabels[formData.projectInfo.timeline] || formData.projectInfo.timeline}\n`;
    }
    
    message += `\nMes coordonnées :\n`;
    message += `Nom : ${formData.contact.name}\n`;
    message += `Email : ${formData.contact.email}\n`;
    message += `Téléphone : ${formData.contact.phone}\n`;
    if (formData.contact.address) {
      message += `Adresse : ${formData.contact.address}\n`;
    }
    
    message += `\nMerci de me contacter pour discuter de mon projet.\n\nCordialement`;

    return message;
  }

  // Envoyer par email
  function sendByEmail(message) {
    const subject = encodeURIComponent('Demande de devis - Habitat Confort Service');
    const body = encodeURIComponent(message);
    const email = 'assistante.habitatconfort@gmail.com';
    const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
    
    // Ouvrir le client email
    window.location.href = mailtoLink;
    
    console.log('Envoi par email:', formData);
  }

  // Envoyer par WhatsApp
  function sendByWhatsApp(message) {
    // Numéro WhatsApp (format international sans +)
    const phoneNumber = '33603525438'; // 06.03.52.54.38
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Ouvrir WhatsApp
    window.open(whatsappLink, '_blank');
    
    console.log('Envoi par WhatsApp:', formData);
  }

  // Afficher la confirmation
  function showConfirmation() {
    // Masquer toutes les étapes
    document.querySelectorAll('.chatbot-step').forEach(stepEl => {
      stepEl.classList.remove('active');
    });

    // Afficher l'étape de confirmation
    const confirmationStep = document.getElementById('step-6');
    if (confirmationStep) {
      confirmationStep.classList.add('active');
    }

    // Mettre à jour le message de confirmation
    const confirmationMessage = document.getElementById('confirmation-message');
    if (confirmationMessage) {
      const method = formData.deliveryMethod === 'email' ? 'email' : 'WhatsApp';
      confirmationMessage.textContent = `Votre demande a été envoyée par ${method}. Nous vous contacterons dans les plus brefs délais.`;
    }

    // Mettre à jour les indicateurs
    document.querySelectorAll('.chatbot-step-circle').forEach(circle => {
      circle.classList.remove('active');
      circle.classList.add('inactive');
    });
  }

  // Initialiser le chatbot quand le DOM est prêt
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createChatbotHTML);
  } else {
    createChatbotHTML();
  }

})();

