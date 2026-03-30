package com.example.api.dto;

public class ScatterPointDTO {

  private String geo;
  private Double x;
  private Double y;
  private Integer year;

  public ScatterPointDTO(String geo, Double x, Double y, Integer year) {
    this.geo = geo;
    this.x = x;
    this.y = y;
    this.year = year;
  }

  public ScatterPointDTO(String geo, Double x, Double y) {
    this(geo, x, y, null);
  }

  public String getGeo() {
    return geo;
  }

  public Double getX() {
    return x;
  }

  public Double getY() {
    return y;
  }

  public Integer getYear() {
    return year;
  }
}