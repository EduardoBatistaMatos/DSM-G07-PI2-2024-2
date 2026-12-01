module.exports = {
    indexSobre
}


function indexSobre(req, res) {
    res.render('sobre', { title: 'Sobre' });
}
