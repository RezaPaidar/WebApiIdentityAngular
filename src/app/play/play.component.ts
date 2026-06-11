import { Component, OnInit } from '@angular/core';
import { PlayService } from './play.service';

@Component({
  selector: 'app-play',
  templateUrl: './play.component.html',
  styleUrls: ['./play.component.css']
})
export class PlayComponent implements OnInit {
  message: string | undefined;

  constructor(private PlayService: PlayService) { }

  ngOnInit(): void {
    this.PlayService.getPlayers().subscribe({
      next: (res: any) => this.message = res.value.message,
      error: error => console.log(error)
    })
  }

}
