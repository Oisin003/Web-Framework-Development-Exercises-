import { Injectable } from '@angular/core';
import { NbaPlayer } from './nba-player';
import nbaPlayersData from '../NBAPlayers.json';

@Injectable({
  providedIn: 'root'
})
export class NbaPlayersService {

  players: NbaPlayer[] = nbaPlayersData;

  constructor() { }

  getPlayers(): NbaPlayer[] {
    return this.players;
  }
}
