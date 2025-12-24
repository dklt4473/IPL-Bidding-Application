package com.examly.springapp.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

  @Entity
public class Player{
    @Id
    @GeneratedValue
    long id;
    String name;
    int age;
    String category;
    double biddingPrice;
    boolean sold;
    @ManyToOne
    @JoinColumn(name="team_id")
    @JsonIgnore
    private Team team;
   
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
    public String getCategory() {
        return category;
    }
    public void setCategory(String category) {
        this.category = category;
    }
    public int getAge() {
        return age;
    }
    public void setAge(int age) {
        this.age = age;
    }
    public double getBiddingPrice() {
        return biddingPrice;
    }
    public void setBiddingPrice(double biddingPrice) {
        this.biddingPrice = biddingPrice;
    }
    public boolean isSold() {
        return sold;
    }
    public void setSold(boolean sold) {
        this.sold = sold;
    }
    public Team getTeam() {
        return team;
    }
    public void setTeam(Team team) {
        this.team = team;
    }
   
   
}

