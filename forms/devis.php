<?php
  /**
  * Formulaire de devis - Habitat Confort Service
  * Envoie les données du formulaire de devis par email
  */

  // Adresse email de réception des devis
  $receiving_email_address = 'assistante.habitatconfort@gmail.com';

  // Vérifier si le formulaire a été soumis
  if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Récupérer les données du formulaire
    $nom = isset($_POST['nom']) ? htmlspecialchars($_POST['nom']) : '';
    $prenom = isset($_POST['prenom']) ? htmlspecialchars($_POST['prenom']) : '';
    $email = isset($_POST['email']) ? filter_var($_POST['email'], FILTER_SANITIZE_EMAIL) : '';
    $telephone = isset($_POST['telephone']) ? htmlspecialchars($_POST['telephone']) : '';
    $adresse = isset($_POST['adresse']) ? htmlspecialchars($_POST['adresse']) : '';
    $code_postal = isset($_POST['code_postal']) ? htmlspecialchars($_POST['code_postal']) : '';
    $ville = isset($_POST['ville']) ? htmlspecialchars($_POST['ville']) : '';
    $message = isset($_POST['message']) ? htmlspecialchars($_POST['message']) : '';
    
    // Récupérer les services sélectionnés
    $services = isset($_POST['services']) ? $_POST['services'] : [];
    $services_text = !empty($services) ? implode(', ', $services) : 'Aucun service sélectionné';
    
    // Récupérer le type de projet
    $type_projet = isset($_POST['type_projet']) ? htmlspecialchars($_POST['type_projet']) : '';
    $surface = isset($_POST['surface']) ? htmlspecialchars($_POST['surface']) : '';
    $budget = isset($_POST['budget']) ? htmlspecialchars($_POST['budget']) : '';
    $delai = isset($_POST['delai']) ? htmlspecialchars($_POST['delai']) : '';
    
    // Récupérer l'option choisie (devis, estimation, dpe, etc.)
    $option_choisie = isset($_POST['option']) ? htmlspecialchars($_POST['option']) : '';

    // Validation basique
    if (empty($nom) || empty($prenom) || empty($email) || empty($telephone)) {
      echo json_encode(['status' => 'error', 'message' => 'Veuillez remplir tous les champs obligatoires.']);
      exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
      echo json_encode(['status' => 'error', 'message' => 'Adresse email invalide.']);
      exit;
    }

    // Préparer le contenu de l'email
    $subject = "Nouvelle demande de devis - Habitat Confort Service";
    
    $email_body = "Nouvelle demande de devis reçue\n\n";
    $email_body .= "=== INFORMATIONS CLIENT ===\n";
    $email_body .= "Nom: " . $nom . "\n";
    $email_body .= "Prénom: " . $prenom . "\n";
    $email_body .= "Email: " . $email . "\n";
    $email_body .= "Téléphone: " . $telephone . "\n";
    $email_body .= "Adresse: " . $adresse . "\n";
    $email_body .= "Code postal: " . $code_postal . "\n";
    $email_body .= "Ville: " . $ville . "\n\n";
    
    $email_body .= "=== PROJET ===\n";
    $email_body .= "Type de demande: " . $option_choisie . "\n";
    $email_body .= "Type de projet: " . $type_projet . "\n";
    $email_body .= "Surface: " . $surface . "\n";
    $email_body .= "Budget estimé: " . $budget . "\n";
    $email_body .= "Délai souhaité: " . $delai . "\n\n";
    
    $email_body .= "=== SERVICES SÉLECTIONNÉS ===\n";
    $email_body .= $services_text . "\n\n";
    
    if (!empty($message)) {
      $email_body .= "=== MESSAGE ===\n";
      $email_body .= $message . "\n\n";
    }
    
    $email_body .= "---\n";
    $email_body .= "Date: " . date('d/m/Y à H:i:s') . "\n";

    // En-têtes de l'email
    $headers = "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    // Envoyer l'email
    $mail_sent = mail($receiving_email_address, $subject, $email_body, $headers);

    if ($mail_sent) {
      // Email de confirmation au client
      $confirmation_subject = "Confirmation de votre demande de devis - Habitat Confort Service";
      $confirmation_body = "Bonjour " . $prenom . " " . $nom . ",\n\n";
      $confirmation_body .= "Nous avons bien reçu votre demande de devis.\n";
      $confirmation_body .= "Notre équipe va l'étudier et vous recontactera dans les plus brefs délais.\n\n";
      $confirmation_body .= "Cordialement,\n";
      $confirmation_body .= "L'équipe Habitat Confort Service";
      
      $confirmation_headers = "From: " . $receiving_email_address . "\r\n";
      $confirmation_headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
      
      mail($email, $confirmation_subject, $confirmation_body, $confirmation_headers);
      
      echo json_encode(['status' => 'success', 'message' => 'Votre demande de devis a été envoyée avec succès. Nous vous recontacterons bientôt.']);
    } else {
      echo json_encode(['status' => 'error', 'message' => 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou nous contacter directement.']);
    }
    
  } else {
    echo json_encode(['status' => 'error', 'message' => 'Méthode non autorisée.']);
  }
?>
