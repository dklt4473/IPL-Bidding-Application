import { Component, OnInit } from '@angular/core';
import { Player } from 'src/models/player.model';
import { Team } from 'src/models/team.model';
import { OrganizerService } from '../services/organizer.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-organizer',
  templateUrl: './organizer.component.html',
  styleUrls: ['./organizer.component.css']
})
export class OrganizerComponent implements OnInit {
  teams: Team[] = [];
  players: Player[] = [];
  unsoldPlayers: Player[] = [];
  playersByCategory: Player[] = [];
  playersOfTeamId: Player[] = [];
  showPlayerButtonClicked: boolean = false;
  releasedButtonClicked: boolean = false;
  selectedCategory: any;
  selectedTeam: Team;
  displayTeamId: number;
  displayTeamName: string = "";

  displayErrorMessage:string="";
  errorMessage:boolean=false;

  

  categories: string[] = ['All', 'Batsman', 'Bowler', 'Wicket Keeper', 'All rounder'];

  constructor(private service: OrganizerService, private authService: AuthService) { }

  ngOnInit(): void {
    this.getAllTeams();
    this.getUnsoldPlayers();
    // this.getAllPlayers();
  }

  public getAllTeams() {
    return this.service.getAllTeams().subscribe(data => this.teams = data);
  }

  public getUnsoldPlayers() {
    return this.service.getUnsoldPlayers().subscribe(data => {
      console.log(data);
      this.playersByCategory = data
    },
      (error)=>{
        if (error.status === 500) {
          this.errorMessage=true;
          this.displayErrorMessage="There is no unsold player";
          // alert('There is no unsold player');
        }
      }
      );
    // return this.service.getUnsoldPlayers().subscribe(data => this.unsoldPlayers = data);
  }
  public getAllPlayers(){
    this.service.getPlayers().subscribe(data=> this.playersByCategory=data);
  }
  public filterPlayerByCategory(category: string) {
    // console.log(category);
    if(category=='All'){
      this.errorMessage=false;
      console.log(category);
      this.getUnsoldPlayers();
      // this.displayErrorMessage=null;
    }else{

      this.selectedCategory = category;
      return this.service.getPlayersByCategory(this.selectedCategory).subscribe(data => {
        
        console.log(category);
        // this.displayErrorMessage=null;
        this.playersByCategory = data;
        this.playersByCategory = this.playersByCategory.filter(el => el.sold == false);
        if(this.playersByCategory.length==0){
          this.errorMessage=true;
          this.displayErrorMessage="There is no unsold player with category: "+category;
          // alert("There is no unsold player with category: "+category);
        }else{
          this.errorMessage=false;
        }
      }
      ,(error)=>{
        if (error.status === 500) {
          this.errorMessage=true;
          this.displayErrorMessage="There is no unsold player with category: "+category;
          // alert('No player with category: '+category);
        }
      }
      );
    }
  }

  public assignPlayerToTeamId(teamId: number, player: Player) {
    return this.service.assignPlayerToTeam(teamId, player.id).subscribe(() => {
      this.getAllTeams();
      this.filterPlayerByCategory("All");
    }, error => {
      console.error('Error assigning player:', error);
      if (error.status === 400 && error.error === 'Exceeds team budget') {
        alert('Cannot assign player: Exceeds team budget');
      } else if (error.status === 409 && error.error === 'Player already assigned') {
        alert('Cannot assign player: Player already assigned');
      } else {
        alert('An error occurred while assigning the player.');
      }
    });
  }

  public releasePlayerById(playerId: number) {
    this.releasedButtonClicked = !this.releasedButtonClicked;
    return this.service.releasePlayerFromTeam(playerId).subscribe(() => {
      // this.filterPlayerByCategory(this.selectedCategory);
      this.filterPlayerByCategory("All");
      this.getAllPlayersByTeamId(this.displayTeamId, this.displayTeamName);
      this.getAllTeams(); // Ensure teams are reloaded to reflect budget changes
    }, error => {
      console.error('Error releasing player:', error);
      alert('An error occurred while releasing the player.');
    });
  }

  public getAllPlayersByTeamId(teamId: number, teamName: string) {
    this.showPlayerButtonClicked = !this.showPlayerButtonClicked;
    this.displayTeamName = teamName;
    this.displayTeamId = teamId;
    console.log(teamId);
    return this.service.getPlayerByTeamId(teamId).subscribe(data => {
      this.playersOfTeamId = data;
     // this.playersOfTeamId = this.playersOfTeamId.filter(el => el.sold == true);

    },error=>{
      if(error.status==500){
        alert("No player in team: "+teamName);
        this.playersOfTeamId=[];
      }
    });
  }

  public logout() {
    this.authService.logout();
  }

}
