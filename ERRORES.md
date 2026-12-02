# Errores encontrados en Fixme Rojo

Fui revisando el codigo y ejecutando los comandos del proyecto para encontrar los errores. Primero corregi los problemas de compilacion y despues revise algunos errores de logica.

## Errores corregidos

1. En `PrismaModule` estaba escrito `prisma.sevice.js`, pero el archivo real se llama `prisma.service.ts`. Solo corregi el nombre del archivo importado.

2. En `main.ts` decia `whitelistt`. La opcion correcta es `whitelist`.

3. La contrasena pedia minimo 60 caracteres, aunque el usuario admin usa `Admin123!`. Cambie el minimo a 8 caracteres.

4. En `UsersService` faltaba `await` en `bcrypt.hash`. Este fue de los errores que mas me costo entender. `bcrypt.hash` tarda un momento y devuelve una promesa. Sin `await`, se intentaba guardar la promesa en vez del resultado del hash.

5. En `GET /cursos/:id` faltaba `ParseIntPipe`. Los parametros de una ruta llegan como texto, asi que se necesita convertirlos a numero antes de usar Prisma.

6. `GET /matriculas/mias` buscaba con el id de la matricula en vez de buscar con `userId`. Cambie la condicion para que muestre las matriculas del usuario.

7. El metodo de Prisma estaba escrito como `findUniqe`. El nombre correcto es `findUnique`.

8. Al crear una matricula no se comprobaba si el curso existia, si estaba abierto o si el usuario ya estaba inscrito. Agregue esas revisiones para evitar que se intenten guardar datos incorrectos.

9. Al aprobar una matricula se descontaba un cupo sin revisar si habia lugares. Lo cambie para que el descuento solo ocurra si queda algun cupo. Si no hay lugares, la API devuelve un error.

10. Tambien se podia aprobar dos veces la misma matricula y descontar dos cupos. Ahora el descuento solo se hace cuando cambia por primera vez a `APROBADA`.

11. Al ejecutar el seed aparecio `bcrypt.hash is not a function`. Cambie la importacion de `bcryptjs` en el seed, el registro y el login para que funcione correctamente con ESM.

## Pruebas realizadas

1. **Instalacion de dependencias:** ejecute `npm install` y termino correctamente.

2. **Cliente de Prisma:** ejecute `npm run prisma:generate` y se genero el cliente usando `schema.prisma`.

3. **Migracion de la base de datos:** ejecute `npm run prisma:migrate`, escribi `initial_schema` como nombre y se crearon las tablas de la base de datos.

4. **Seed:** ejecute `npm run prisma:seed` y se cargaron el usuario admin y los cursos de ejemplo.

5. **Compilacion:** ejecute `npm run build` y Nest termino sin errores.

6. **Pruebas automaticas:** ejecute `npm test`. Vitest encontro un archivo con una prueba y la prueba paso correctamente.

7. **Registro y login:** probe `POST /auth/register` y `POST /auth/login` con resultados correctos.

8. **Autenticacion:** probe `GET /users/me` con token y sin token. Con token funciono y sin token devolvio `401`.

9. **Cursos:** probe `GET /cursos` y `GET /cursos/:id`, incluyendo un curso inexistente que devolvio `404`.

10. **Matriculas:** cree una matricula valida y probe un curso inexistente y una matricula repetida.

11. **Aprobacion:** probe `PATCH /matriculas/:id` y confirme que el cupo disminuyo una sola vez.

12. **Permisos:** probe las rutas de administrador con un usuario normal y con el admin. El usuario normal recibio `403` y el admin pudo realizar la accion.

13. **Credenciales incorrectas:** probe un login con datos incorrectos y devolvio `401`.

## Estado actual

El proyecto compila, el seed funciona y las pruebas automaticas y de endpoints terminaron correctamente.
