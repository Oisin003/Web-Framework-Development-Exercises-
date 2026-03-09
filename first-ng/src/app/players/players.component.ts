import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { RouterOutlet } from '@angular/router';
// import { PlayersComponent } from "./players/players.component";
import { Player } from '../player';
import { inject } from '@angular/core';
import { PlayersService } from '../players.service';
import {JsonPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-players',
    standalone: true,
    imports: [ JsonPipe, RouterLink],
    templateUrl: './players.component.html',
    styleUrls: ['./players.component.css']
})
export class PlayersComponent {
    title = 'first-ng';
    //   players = [
    //     {id: 100, name: "Pedri"}, 
    //     {id: 101, name: "Gavi"}, 
    //     {id: 102, name: "Yamal"}  
    // ];

    displayPlayers: boolean = false;
    players : Player[] = []
    newPlayer : Player = { "id": 0, "name": "Lewandowski", full_name: "Robert Lewandowski", dob: "August 21, 1988" };

    

    // displayPlayers: boolean = false;

    // players : Player[] = []

    // players : Player[] = [
    //     { id: 100, name: "Pedri" },
    //     { id: 101, name: "Gavi" },
    //     { id: 102, name: "Yamal" }

    // ];

    // playerService = inject(PlayersService);

    constructor(private playerService: PlayersService) {
        // this.players = this.playerService.getPlayers();
        this.playerService.getPlayers().subscribe(
            response => {
                this.players = response;
                console.log(response);
            }
        );
    }

    addPlayer(){
        this.playerService.addPlayer(this.newPlayer).subscribe(
            response => {
                console.log(response);
                // Add the new player to the table immediately
                this.players.push(response);
                // Create a new player object for the next add
                const nextId = Math.max(...this.players.map(p => p.id)) + 1;
                this.newPlayer = { id: nextId, name: "New Player", full_name: "Full Name", dob: "January 1, 2000" };
            }
        );
    }
}
