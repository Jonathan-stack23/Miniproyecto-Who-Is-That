/// <reference path="../pb_data/types.d.ts" />

// Migración inicial: estructura de datos para jugar online
// - users:         cuentas de jugador (auth) + estadísticas (wins/losses/games)
// - rooms:         salas de juego (código, modo, contraseña, estado)
// - room_players:  jugadores dentro de una sala (slot, equipo, secreto, tablero)
// - game_states:   estado de la partida en curso de cada sala (turno, ronda, fase)

const AUTH_RULE = "@request.auth.id != \"\"";

migrate((app) => {
    // ============ 1. Campos extra en la colección de usuarios (auth) ============
    const users = app.findCollectionByNameOrId("users");
    users.fields.add(new TextField({ name: "username", required: true, min: 3, max: 20 }));
    users.fields.add(new NumberField({ name: "wins", min: 0 }));
    users.fields.add(new NumberField({ name: "losses", min: 0 }));
    users.fields.add(new NumberField({ name: "games", min: 0 }));
    users.indexes = (users.indexes || []).concat([
        "CREATE UNIQUE INDEX `idx_users_username` ON `users` (`username`)",
    ]);
    app.save(users);

    // ============ 2. Salas ============
    const rooms = new Collection({
        name: "rooms",
        type: "base",
        listRule: AUTH_RULE,
        viewRule: AUTH_RULE,
        createRule: AUTH_RULE,
        updateRule: AUTH_RULE,
        deleteRule: AUTH_RULE,
    });
    rooms.fields.add(new TextField({ name: "code", required: true, min: 4, max: 8 }));
    rooms.fields.add(new TextField({ name: "name", required: true, max: 60 }));
    rooms.fields.add(new SelectField({ name: "mode", required: true, maxSelect: 1, values: ["1v1", "2v2"] }));
    rooms.fields.add(new TextField({ name: "password", max: 40 }));
    rooms.fields.add(new TextField({ name: "hostId", max: 20 }));
    rooms.fields.add(new TextField({ name: "hostName", max: 30 }));
    rooms.fields.add(new SelectField({ name: "status", maxSelect: 1, values: ["waiting", "playing", "finished"] }));
    rooms.indexes = ["CREATE UNIQUE INDEX `idx_rooms_code` ON `rooms` (`code`)"];
    app.save(rooms);

    const roomsId = rooms.id;
    const usersId = users.id;

    // ============ 3. Jugadores de cada sala ============
    const roomPlayers = new Collection({
        name: "room_players",
        type: "base",
        listRule: AUTH_RULE,
        viewRule: AUTH_RULE,
        createRule: AUTH_RULE,
        updateRule: AUTH_RULE,
        deleteRule: AUTH_RULE,
    });
    roomPlayers.fields.add(new RelationField({ name: "room", required: true, collectionId: roomsId, maxSelect: 1, cascadeDelete: true }));
    roomPlayers.fields.add(new RelationField({ name: "user", collectionId: usersId, maxSelect: 1 }));
    roomPlayers.fields.add(new TextField({ name: "username", max: 30 }));
    roomPlayers.fields.add(new NumberField({ name: "slot", min: 1, max: 4 }));
    roomPlayers.fields.add(new TextField({ name: "team", max: 10 }));
    roomPlayers.fields.add(new BoolField({ name: "isHost" }));
    roomPlayers.fields.add(new TextField({ name: "secret", max: 40 }));
    roomPlayers.fields.add(new JSONField({ name: "board", maxSize: 200000 }));
    app.save(roomPlayers);

    // ============ 4. Estado de la partida por sala ============
    const gameStates = new Collection({
        name: "game_states",
        type: "base",
        listRule: AUTH_RULE,
        viewRule: AUTH_RULE,
        createRule: AUTH_RULE,
        updateRule: AUTH_RULE,
        deleteRule: AUTH_RULE,
    });
    gameStates.fields.add(new RelationField({ name: "room", required: true, collectionId: roomsId, maxSelect: 1, cascadeDelete: true }));
    gameStates.fields.add(new NumberField({ name: "currentPlayer", min: 1, max: 4 }));
    gameStates.fields.add(new NumberField({ name: "round", min: 1 }));
    gameStates.fields.add(new TextField({ name: "phase", max: 20 }));
    gameStates.fields.add(new NumberField({ name: "winnerSlot", max: 4 }));
    app.save(gameStates);

}, (app) => {
    app.delete(app.findCollectionByNameOrId("game_states"));
    app.delete(app.findCollectionByNameOrId("room_players"));
    app.delete(app.findCollectionByNameOrId("rooms"));

    const users = app.findCollectionByNameOrId("users");
    users.fields.removeByName("username");
    users.fields.removeByName("wins");
    users.fields.removeByName("losses");
    users.fields.removeByName("games");
    app.save(users);
});
