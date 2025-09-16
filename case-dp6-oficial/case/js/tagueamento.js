
// instalação do google tag manager

(function(w,d,s,l,i){
    w[l]=w[l]||[];
    w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
    var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),
        dl=l!='dataLayer'?'&l='+l:'';
    j.async=true;
    j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
    f.parentNode.insertBefore(j,f);
})(window, document, 'script', 'dataLayer', 'GTM-TG9S3W4');
// === End Google Tag Manager ===

// Função para enviar eventos para o GTM
function enviarEventoGTM(nomeEvento, parametros = {}) {
    if (window.dataLayer) {
        window.dataLayer.push({
            event: nomeEvento,
            ...parametros
        });
        console.log(`Evento enviado: ${nomeEvento}`, parametros);
    } else {
        console.warn('dataLayer não está disponível.');
    }
}

// Evento "entre em contato"
$(document).ready(function() {
    $('a.menu-lista-link.menu-lista-contato').on('click', function() {
        enviarEventoGTM('click', {
            page_location: $(this).attr('href'), // URL do link clicado
            element_name: $(this).text(),       // texto do link
            element_group: "menu"               // grupo do elemento
        });
    });
});

// Evento "download PDF"
$(document).ready(function() {
    $('a.menu-lista-link.menu-lista-download').on('click', function() {
        enviarEventoGTM('file_download', {
            page_location: $(this).attr('href'), // URL do link clicado
            element_name: $(this).text(),       // texto do link
            element_group: "menu"               // grupo do elemento
        });
    });
});


// Evento click em botões
$(document).ready(function() {
    $('.cards-montadoras .card-montadoras').on('click', function() {
        enviarEventoGTM('click', {
            page_location: $(this).attr('href'), // URL do link clicado
            element_name: $(this).find('.card-title').text(),      // texto 
            element_group: "ver-mais"               // grupo do elemento
        });
    });
});

//evento de preenchimento do campo

$(document).ready(function() {
    var $form = $('form.contato');
    
    // Campos de texto e textarea: dispara no blur (quando sai do campo)
    $form.find('input[type="text"], input[type="email"], input[type="tel"], textarea').on('blur', function() {
        sendFormStart($(this));
    });
    
    // Checkbox, radio e select: continua disparando no change
    $form.find('input[type="checkbox"], input[type="radio"], select').on('change', function() {
        sendFormStart($(this));
    });

    function sendFormStart($field) {
        var formId = $field.closest('form').attr('id') || 'form-contato';
        var formName = $field.attr('name') || $field.attr('id') || 'campo-sem-nome';
        var formDestination = $field.closest('form').attr('action') || window.location.href;

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'form_start',
            'page_location': window.location.href,
            'form_id': formId,
            'form_name': formName,
            'form_destination': formDestination
        });

        console.log('Evento enviado:', formId, formName, formDestination);
    }
});

//evento do envio do formulário

$(document).ready(function() {
    $('form.contato').on('submit', function(e) {
        e.preventDefault(); // evita envio real para teste

        var $form = $(this);
        var $submitButton = $form.find('button[type="submit"], input[type="submit"]').first();

        // ID e NAME do form
        var formId = $form.attr('id') || 'contato';
        var formName = $form.attr('name') || formId;

        // Destino do formulário: action se existir, senão página atual
        var formDestination = $form.attr('action') || window.location.href;

        // Texto do botão de envio
        var formSubmitText = $submitButton.text().trim() || $submitButton.val().trim() || 'Enviar';

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'form_submit',
            'page_location': window.location.href,
            'form_id': formId,
            'form_name': formName,
            'form_destination': formDestination,
            'form_submit_text': formSubmitText
        });

        console.log('Evento form_submit enviado:', {
            page_location: window.location.href,
            form_id: formId,
            form_name: formName,
            form_destination: formDestination,
            form_submit_text: formSubmitText
        });

        
    });
});

//Eventos de pop up

$(document).ready(function() {
    var $form = $('form.contato');

    var $lightboxContent = $('.lightbox-content');
    if ($lightboxContent.length) {
        var observer = new MutationObserver(function(mutationsList) {
            mutationsList.forEach(function(mutation) {
                if ($lightboxContent.is(':visible') && $lightboxContent.text().trim() === 'Obrigado pelo seu contato!') {
                    if (!$lightboxContent.data('event-sent')) {
                        var formId = $form.attr('id') || 'form-contato';
                        var formName = $form.attr('name') || $form.attr('id') || 'form-contato';

                        window.dataLayer = window.dataLayer || [];
                        window.dataLayer.push({
                            'event': 'view_form_success',
                            'page_location': window.location.href,
                            'form_id': formId,
                            'form_name': formName
                        });

                        console.log('Evento view_form_success enviado:', formId, formName);

                        $lightboxContent.data('event-sent', true); // marca como enviado
                    }
                }
            });
        });

        observer.observe($lightboxContent[0], { childList: true, subtree: true, characterData: true, attributes: true });
    }
});

//datalayer okk
