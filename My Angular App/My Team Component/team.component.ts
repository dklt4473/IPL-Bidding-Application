import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

import { AdminService } from '../services/admin.service';

import { Player } from 'src/models/player.model';
import { Team } from 'src/models/team.model';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent implements OnInit {
  constructor(private adminService: AdminService) { }
  
//teams:Team[]=[]
  
  ngOnInit(): void {
    this.getTeams();
    // this.getPlayers();
  }
@Input()teams: Team[]=[];
@Input()players: Player[];

@Input()editedTeam: Team | null=null;
@Output()editTeamEvent = new EventEmitter<Team>();
@Output()saveEditedTeamEvent = new EventEmitter<void>();
@Output()cancelEditTeamEvent = new EventEmitter<void>();
@Output()deleteTeamEvent = new EventEmitter<number>();
@Output()createTeamEvent = new EventEmitter<Team>();

newTeam: Team={name:'',maximumBudget: 1};

//  editedTeam: Team | null=null;
editedPlayer: Player | null=null;

get maxBidStatus(): string{
  // console.log(this.newTeam.maximumBudget);
  if(this.newTeam.maximumBudget==1){
    return "1";
  }else if(this.newTeam.maximumBudget && this.newTeam.maximumBudget<1000){
    return 'Too Low';
  }else if(this.newTeam.maximumBudget && this.newTeam.maximumBudget<5000){
    return 'Low';
  }else{
    return 'Good Budget';
  }
}

onEditTeam(team:Team):void{
  console.log(team);
  this.editTeamEvent.emit(team);
}

onSaveEditedTeam(): void{
  this.saveEditedTeamEvent.emit();
  this.getTeams();
}

onCancelEditTeam(): void{
  this.cancelEditTeamEvent.emit();
}
onDeleteTeam(teamId: number): void{
  this.deleteTeamEvent.emit(teamId);
}
createTeam(): void{
  this.createTeamEvent.emit(this.newTeam);
  this.newTeam={name: '',maximumBudget: 1};
}

getTeams(){
this.adminService.getTeams().subscribe(x=>{
  console.log(x);
  this.teams=x
});
}

}
