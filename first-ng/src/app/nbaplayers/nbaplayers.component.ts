import { Component, inject } from '@angular/core';
import { NbaPlayer } from '../nba-player';
import { NbaPlayersService } from '../nba-players.service';

@Component({
    selector: 'app-nbaplayers',
    standalone: true,
    imports: [],
    templateUrl: './nbaplayers.component.html',
    styleUrl: './nbaplayers.component.css'
})
export class NbaplayersComponent {
    title = 'first-ng';

    players: NbaPlayer[] = [];

    nbaPlayersService = inject(NbaPlayersService);

    constructor() {
        this.players = this.nbaPlayersService.getPlayers();
    }
}
