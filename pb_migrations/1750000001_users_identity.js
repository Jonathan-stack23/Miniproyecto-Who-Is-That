/// <reference path="../pb_data/types.d.ts" />

// Permite iniciar sesión usando el usuario O el email.
// Por defecto PocketBase solo acepta el email como identidad.
migrate((app) => {
    const users = app.findCollectionByNameOrId("users");
    users.passwordAuth.identityFields = ["email", "username"];
    app.save(users);
}, (app) => {
    const users = app.findCollectionByNameOrId("users");
    users.passwordAuth.identityFields = ["email"];
    app.save(users);
});
