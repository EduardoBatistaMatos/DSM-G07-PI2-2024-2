
module.exports = {
    index,
    indexLogin,
    indexNotFound,   

}

function index(req, res) {
    console.log('Rota Raiz Encontrada!!!');
    res.send('<h3> Rota Raiz Encontrada!');
}
function indexLogin(req, res) {
    res.render('login.ejs', {
        title:"Login",
        mensagem: "Senha do usuário"
    })
}

function indexNotFound(req, res) {
    res.send('<h3>Página Não Encontrada!</h3><p> Erro 404</p>')
}