$(document).ready(function () {
    // Componentes Materialize
    $('.sidenav').sidenav();
    $('.slider').slider();
    $('.modal').modal();
    $('.materialboxed').materialbox();
    $('input#input_text, textarea#textarea2').characterCounter();
  

    // Confirmação de interesese
    $('#btn-confirmar').on('click', function () {
        M.toast({ html: '✅ Interesse registrado! Entraremos em contato em breve.', classes: 'green darken-2' });
    });
});