module.exports = {
    indexContato
}


function indexContato(req, res) {
    res.render('contato', { title: 'Fale Conosco' });
}
