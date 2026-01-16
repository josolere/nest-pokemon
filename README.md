<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

#Ejcutar en desarrollo

1. Clonar respositorio
2. Ejecutar

```
npm install
```
3. Tener instalado nest CLI

```
npm i -g @nestjs/cli
```

4. Levantar la base de datos

```
docker-compose up -d
```

5. Clonar el archivo ```.env.template``` y renombrar la copia a ```.env```

6. Llenar las variables de entorno definidas en el ```.env```

7. ejecutar la aplicacion en env:
```
npm start:dev
```

6. Reconstruir la base de datos, agregar datos iniciales desde postman.

```
http://localhost:3000/api/v2/seed
```

##Stack usado
*MongoDB
*Nest