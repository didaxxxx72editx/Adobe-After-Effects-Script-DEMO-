(function () {
    app.beginUndoGroup("Crear composición con texto");

    try {
        // Crear composición: nombre, ancho, alto, aspecto de píxel, duración (s), fps
        var comp = app.project.items.addComp("Mi Comp", 1920, 1080, 1, 10, 30);
        comp.openInViewer();

        // Fondo sólido
        var fondo = comp.layers.addSolid([0.1, 0.1, 0.2], "Fondo", comp.width, comp.height, 1);

        // Capa de texto
        var texto = comp.layers.addText("Hola, After Effects");
        var propTexto = texto.property("Source Text");
        var docTexto = propTexto.value;
        docTexto.fontSize = 100;
        docTexto.fillColor = [1, 1, 1];
        docTexto.justification = ParagraphJustification.CENTER_JUSTIFY;
        propTexto.setValue(docTexto);

        // Posición centrada
        texto.property("Position").setValue([comp.width / 2, comp.height / 2]);

        // Animación de opacidad con keyframes
        var opacidad = texto.property("Opacity");
        opacidad.setValueAtTime(0, 0);
        opacidad.setValueAtTime(1, 100);

        // Expresión: pequeño movimiento ondulante en la posición
        texto.property("Position").expression =
            "[value[0], value[1] + Math.sin(time*2)*20]";

    } catch (e) {
        alert("Error: " + e.toString());
    }

    app.endUndoGroup();
    })();
