  function mostrarPase(d, codigo) {

    const primer = d.nombre.split(/\s+/)[0];
    $("#form-zona").innerHTML =
      '<div class="pase" role="status" tabindex="-1" id="pase">' +
        '<div class="pase-top"><span>Pase de preinscripción</span><span>' + esc(codigo) + "</span></div>" +
        '<div class="pase-body">' +
          "<h3 style=\"font-size:1.5rem;font-stretch:118%\">¡Listo, " + esc(primer) + "! Ya estás preinscrito.</h3>" +
          '<div class="pase-ruta">' +
            '<div><span class="lbl">Pasajero</span><strong>' + esc(d.nombre) + "</strong></div>" +
            '<svg width="34" height="34" viewBox="-17 -17 34 34" aria-hidden="true"><path d="M14 0 L4 -3 L-2 -12 L-6 -12 L-3 -3 L-10 -3 L-13 -7 L-16 -7 L-14 0 L-16 7 L-13 7 L-10 3 L-3 3 L-6 12 L-2 12 L4 3 Z" fill="#5B2563"/></svg>' +
            '<div class="der"><span class="lbl">Destino</span><strong>' + esc(d.carrera || "Aerobol Academy") + "</strong></div>" +
          "</div>" +
          '<div class="pase-datos">' +
            '<div><span class="lbl">Al número</span><strong>' + esc(d.whatsapp) + "</strong></div>" +
          "</div>" +
          "<p>Un asesor de Aerobol te contactará muy pronto. Si no quieres esperar, escríbenos ahora por WhatsApp.</p>" +
          '<div class="pase-asesores">' +
            '<a class="btn" href="https://wa.me/59163508033?text=' + encodeURIComponent(CONFIG.mensajeWhatsapp) + '" target="_blank" rel="noopener">Contactar asesor Nicolás</a>' +
            '<a class="btn" href="https://wa.me/59161346596?text=' + encodeURIComponent(CONFIG.mensajeWhatsapp) + '" target="_blank" rel="noopener">Contactar asesor Estefani</a>' +
          "</div>" +
        "</div>" +
      "</div>";
    const pase = $("#pase"); pase.focus({ preventScroll: true });
    $("#preinscripcion").scrollIntoView({ behavior: "auto", block: "start" });
  }
