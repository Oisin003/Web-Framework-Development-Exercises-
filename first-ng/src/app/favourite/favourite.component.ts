import { Component } from '@angular/core';

@Component({
  selector: 'app-favourite',
  standalone: true,
  imports: [],
  templateUrl: './favourite.component.html',
  styleUrl: './favourite.component.css'
})
export class FavouriteComponent {
  isFavourite: boolean = false;
  favouriteImageUrl: string = 'assets/star.png';
  notFavouriteImageUrl: string = 'assets/star-empty.png';

  onFavouriteClick(): void {
    this.isFavourite = !this.isFavourite;
  }
}
