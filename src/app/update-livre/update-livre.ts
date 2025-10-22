import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre';
import { ActivatedRoute, Router} from '@angular/router';
import { Theme } from '../model/theme.model';

@Component({
  selector: 'app-update-livre',
  standalone: true, 
  imports: [FormsModule, CommonModule],
  templateUrl: './update-livre.html',
  styles: ``
})
export class UpdateLivre  implements OnInit{
  currentLivre  = new Livre(); 
  themes! : Theme[]; 
  updatedTheId! : number;
   constructor(private activatedRoute: ActivatedRoute,
              private router :Router, 
              private livreService: LivreService) { } 
  ngOnInit(): void {
    //console.log(this.activatedRoute.snapshot.params['id']);
    this.themes = this.livreService.listeThemes();
    this.currentLivre = this.livreService.consulterLivre(this.activatedRoute.snapshot. params['id']);
    this.updatedTheId= this.currentLivre.theme.idThe;
    console.log(this.currentLivre); 
  }
  updateLivre()
  { 
    //console.log(this.currentLivre);
    this.currentLivre.theme=this.livreService.consulterTheme(this.updatedTheId);
    this.livreService.updateLivre(this.currentLivre);
    this.router.navigate(['livres']);
  }
  

}
