package com.example.api.model;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "statcan_34100180_condition_raw")
public class ScatterplotData {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(name = "ref_date", nullable = false)
  private Integer refDate;

  @Column(nullable = false, length = 128)
  private String geo;

  @Column(length = 32)
  private String dguid;

  @Column(name = "facility_type", nullable = false, length = 255)
  private String facilityType;

  @Column(name = "condition_rating", nullable = false, length = 64)
  private String conditionRating;

  @Column(name = "value_pct", precision = 10, scale = 4)
  private BigDecimal valuePct;

  public Long getId() {
    return id;
  }

  public Integer getRefDate() {
    return refDate;
  }

  public void setRefDate(Integer refDate) {
    this.refDate = refDate;
  }

  public String getGeo() {
    return geo;
  }

  public void setGeo(String geo) {
    this.geo = geo;
  }

  public String getDguid() {
    return dguid;
  }

  public void setDguid(String dguid) {
    this.dguid = dguid;
  }

  public String getFacilityType() {
    return facilityType;
  }

  public void setFacilityType(String facilityType) {
    this.facilityType = facilityType;
  }

  public String getConditionRating() {
    return conditionRating;
  }

  public void setConditionRating(String conditionRating) {
    this.conditionRating = conditionRating;
  }

  public BigDecimal getValuePct() {
    return valuePct;
  }

  public void setValuePct(BigDecimal valuePct) {
    this.valuePct = valuePct;
  }
}