package com.example.api.dto;

public class DashboardDTO {

  private final long totalFacilities;
  private final double accessiblePct;
  private final double poorConditionPct;

  public DashboardDTO(
    long totalFacilities,
    double accessiblePct,
    double poorConditionPct
  ) {
    this.totalFacilities = totalFacilities;
    this.accessiblePct = accessiblePct;
    this.poorConditionPct = poorConditionPct;
  }

  public long getTotalFacilities() { return totalFacilities; }
  public double getAccessiblePct() { return accessiblePct; }
  public double getPoorConditionPct() { return poorConditionPct; }
}