//Practica 1


PARA EJECUTAR EL PROGRAMA: 
    primero instalar todo lo necesario de no tenerlo ya, tambien comprobar que se tiene node;
    con comandos en el terminal de visual.
        Comando: 
        node -v 
        npm -v
        de no tener instalado node deberíamos instalarlo en su página.
        de no tener instalado npm ejecutaríamos por terminal:  
        npm install;
        con esto se deberia de instalar todos los archivos necesarios;

    para ejecutar el programa ponemos el siguiente comando;
        Comando: npm run dev
        con este comando se crea el proyecto y muestra una url en el terminal de localhost, se accede al link y se abre el navegador.


    el proyecto nos pide crear varios componentes, el principal es el App.tsx donde tenemos la logica del proyecto. Los demas componentes van dentro de la carpeta que hemos creado llamada components y en una subcarpeta llamada character siguiendo la estructura de los proyectos vistos en clase con una api de rickymorty, los componentes CharacterCard, CharacterList, el error y el loader.

    La llamada a la API de SWAPI que es la que utilizamos en este proyecto se realiza en app.tsx mediante useEffect ademas los personajes se almacenan en el estado characters y se acumulan usando el valor next que devuelve la API para implementar la paginación.

    error y loader muestran por pantalla un mensaje de cargando o error.

    Paginación

    Se implementa un botón “Siguiente Página” que utiliza la URL next que devuelve la API.