/**
 * Middleware de gestion des erreurs
 */
function errorHandler(err, req, res, next) {
    console.error('❌ Erreur:', err.message);
    console.error(err.stack);

    const statusCode = err.statusCode || 500;

    res.status(statusCode).render('error', {
        title: 'Erreur',
        message: err.message || 'Une erreur est survenue',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
}

/**
 * Middleware pour gérer les 404
 */
function notFoundHandler(req, res, next) {
    res.status(404).render('error', {
        title: 'Page non trouvée',
        message: 'La page que vous recherchez n\'existe pas',
        error: {}
    });
}

module.exports = {
    errorHandler,
    notFoundHandler
};
