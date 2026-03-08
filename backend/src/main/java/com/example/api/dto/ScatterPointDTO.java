package com.example.api.dto;

public class ScatterPointDTO {

    private String geo;
    private Double x;
    private Double y;

    public ScatterPointDTO(String geo, Double x, Double y) {
        this.geo = geo;
        this.x = x;
        this.y = y;
    }

    public String getGeo() { return geo; }
    public Double getX() { return x; }
    public Double getY() { return y; }
}