interface player {
    id: string
    x: number
    y: number
}

const players = new Map<string, player>();

export function getPlayer(id: string) {
    if (id)
        return players.get(id);
    return null
}

export function addPlayer(id: string) {
    if(!id)
        return null;
    players.set(id, {
        id,
        x: 0,
        y: 0
    });
    return players.get(id);
}

export function removePlayer(id: string) {
    return players.delete(id);
}

export function getAllPlayers() {
    return players.values();
}