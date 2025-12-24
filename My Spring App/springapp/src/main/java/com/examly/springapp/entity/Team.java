package com.examly.springapp.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Team {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private long id;
    private String name;
    private double maximumBudget;
    private double currentBudget;

    @OneToMany(mappedBy="team", cascade=CascadeType.ALL)
    @JsonIgnore
    private List<Player> players;

    public long getId() {
        return id;
    }
    public void setId(long id) {
        this.id = id;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public double getMaximumBudget() {
        return maximumBudget;
    }
    public void setMaximumBudget(double maximumBudget) {
        this.maximumBudget = maximumBudget;
        this.currentBudget = maximumBudget;
    }
    public double getCurrentBudget() {
        return currentBudget;
    }
    public void setCurrentBudget(double currentBudget) {
        this.currentBudget = currentBudget;
    }
    public List<Player> getPlayers() {
        return players;
    }
    public void setPlayers(List<Player> players) {
        this.players = players;
    }

    public void addPlayer(Player p) {
        players.add(p);
    }

    public Team(){
        this.currentBudget = this.maximumBudget;
    }
}
