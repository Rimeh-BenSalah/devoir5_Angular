import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Livre } from '../model/livre.model';
import { LivreService } from '../services/livre';
import { Router } from '@angular/router';
import { Theme } from '../model/theme.model';

@Component({
  selector: 'app-add-livre',
  standalone: true, 
  imports: [FormsModule],
  templateUrl: './add-livre.html',
  styleUrl: './add-livre.css'
})
export class AddLivre implements OnInit {
  newLivre = new Livre(); 
  themes! : Theme[];
  newIdThe! : number; 
  newTheme! : Theme;
   message! : string;
  constructor(private livreService: LivreService,private router :Router) { } 
   ngOnInit(): void {
    this.themes = this.livreService.listeThemes();
  }
  addLivre(){ 
    //console.log(this.newLivre); 
    this.newTheme= this.livreService.consulterTheme(this.newIdThe); 
    this.newLivre.theme = this.newTheme;
    this.livreService.ajouterLivre(this.newLivre); 
    this.message = "Livre "+this.newLivre.nomLivre +" ajouté avec succès !"
    this.router.navigate(['livres']);
  } 
}
