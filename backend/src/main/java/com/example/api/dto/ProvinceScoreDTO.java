package com.example.api.dto;


public class ProvinceScoreDTO {
    private String geo;
    private Double avgScore;

    public ProvinceScoreDTO(String geo, Double avgScore) {
        this.geo = geo;
        this.avgScore = avgScore;
    }

    public String getGeo() 
    {
        return geo;
    }

    public Double getAvgScore() {
        return avgScore;
    }
    
}
