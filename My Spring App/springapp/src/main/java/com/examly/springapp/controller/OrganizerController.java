package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.entity.Player;
import com.examly.springapp.entity.Team;
import com.examly.springapp.exception.PlayerAlreadyAssignedException;
import com.examly.springapp.service.OrganizerService;

@RestController
@CrossOrigin(allowedHeaders = "*", origins = "*")
public class OrganizerController {
    @Autowired
    private OrganizerService service;

    @GetMapping("api/organizer/sold-players")
    public List<Player> getSoldPlayers() {
        return service.getSoldPlayers();
    }

    @PostMapping("api/organizer/assign-player")
    public ResponseEntity<?> assignPlayer(@RequestParam Long playerId, @RequestParam Long teamId) {
        try{
        boolean b = service.assignPlayerToTeam(playerId, teamId);

        if (b) {
           new ResponseEntity<>(b,HttpStatus.OK);
        }
        throw new PlayerAlreadyAssignedException("Player already assigned");
    }catch(Exception e){
        return new ResponseEntity<>("Player already assigned",HttpStatus.INTERNAL_SERVER_ERROR);
    }
    }

    @GetMapping("api/organizer/unsold-players")
    public List<Player> getUnSoldPlayers() {
        return service.getUnsoldPlayers();
    }

    @PutMapping("api/organizer/release-player/{playerId}")
    public boolean releasePlayer(@PathVariable Long playerId) {
        return service.releasePlayerFromTeam(playerId);
    }

    @GetMapping("api/organizer/player-list/{teamId}")
    public List<Player> specificTeamId(@PathVariable Long teamId) {
        return service.getPlayerListByTeamId(teamId);
    }

    @GetMapping("api/organizer/player-list/category/{category}")
    public List<Player> categoryPlayerList(@PathVariable String category) {
        return service.getDataByCategory(category);
    }

    @GetMapping("api/organizer/team-list")
    public List<Team> getAllTeam() {
        return service.getAllTeams();
    }
}
