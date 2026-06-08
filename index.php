<?php
// index.php

// page demandée dans l'URL, ex : index.php?page=competences
$page = $_GET['page'] ?? 'accueil';

// liste des pages autorisées
$pagesAutorisees = ['accueil', 'competences', 'culture', 'stage', 'recruteur', 'profil'];
if (!in_array($page, $pagesAutorisees)) {
    $page = 'accueil';
}
?>

<?php include __DIR__ . '/templates/header.html'; ?>

<main class="container">
    <?php
        if ($page === 'accueil') {
            include 'accueil.html';
        }
        if ($page === 'competences') {
            include 'competences.html';
        }
        if ($page === 'culture') {
            include 'culture.html';
        }
        if ($page === 'stage') {
            include 'stage.html';
        }
        if ($page === 'recruteur') {
            include 'recruteur.html';
        }
        if ($page === 'profil') {
            include 'profil.html';
        }
    ?>
</main>

<?php include __DIR__ . '/templates/footer.html'; ?>


