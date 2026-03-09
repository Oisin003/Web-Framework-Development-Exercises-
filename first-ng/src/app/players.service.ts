import { Injectable } from '@angular/core';
import { Player } from './player';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlayersService {
  url = 'http://localhost:3000/players/'

  // players: Player[] = [
  //   { id: 100, name: "Pedri" },
  //   { id: 101, name: "Gavi" },
  //   { id: 102, name: "Yamal" }
  // ]

  constructor(private http: HttpClient) { }

  // getPlayers(): Observable<Player[]> {
  //   return of(this.players);
  // }

  getPlayers(): Observable<Player[]> {
    return this.http.get<Player[]>(this.url);
  }

  // addPlayer(player: Player){
  //   // If client didn't provide an id, generate one
  //   if (!player.id || player.id === 0) {
  //     const maxId = this.players.length ? Math.max(...this.players.map(p => p.id)) : 100;
  //     player.id = maxId + 1;
  //   }
  //   this.players.push(player);
  //   return of(player);
  // }

  addPlayer(player: Player) {
    return this.http.post<Player>(this.url, player);
  }

  getPlayer(id: number): Observable<Player> {
    return this.http.get<Player>(`${this.url}${id}`);
  }
}
