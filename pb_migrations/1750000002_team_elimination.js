/// <reference path="../pb_data/types.d.ts" />

// Confirmación de eliminación por equipo (2v2):
// - elimPending:   personajes que ESTE jugador marcó para eliminar (pendiente).
// - elimConfirmed: el jugador ya pulsó "CONFIRMAR ELIMINADOS".
// El tablero compartido del equipo solo se actualiza cuando AMBOS compañeros
// han confirmado, evitando que uno elimine sin contar con el otro.

migrate((app) => {
    const rp = app.findCollectionByNameOrId("room_players");
    rp.fields.add(new JSONField({ name: "elimPending", maxSize: 200000 }));
    rp.fields.add(new BoolField({ name: "elimConfirmed" }));
    app.save(rp);
}, (app) => {
    const rp = app.findCollectionByNameOrId("room_players");
    rp.fields.removeByName("elimPending");
    rp.fields.removeByName("elimConfirmed");
    app.save(rp);
});
