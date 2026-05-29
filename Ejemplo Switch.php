<html>
    <head>
        <title>Ejemplo de PHP con el SWITCH</title>
    </head>

    <body>
        <?php
        $posicion="arriba";


        switch($posicion)
        {

        case"arriba":
            echo"la variable contiene";
            echo"el valor arriba";
            break;

            case "abajo":
                echo "la variable contiene";
                echo "el valor abajo";
                break;

                default:
                echo "la variable contiene otro valor";
                echo "distinto de arriba y abajo";
        }
        ?>
    </body>
</html>