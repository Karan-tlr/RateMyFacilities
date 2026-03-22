package com.example.api.dto;

public class ProvinceHeatmapDTO {

    private final String geo;
    private final long totalFacilities;
    private final double accessiblePct;
    private final double poorConditionPct;
    private final double conditionScore;

    public ProvinceHeatmapDTO(
        String geo,
        long totalFacilities,
        double accessiblePct,
        double poorConditionPct,
        double conditionScore
    ) {
        this.geo = geo;
        this.totalFacilities = totalFacilities;
        this.accessiblePct = accessiblePct;
        this.poorConditionPct = poorConditionPct;
        this.conditionScore = conditionScore;
    }

    public String getGeo() {
        return geo;
    }

    public long getTotalFacilities() {
        return totalFacilities;
    }

    public double getAccessiblePct() {
        return accessiblePct;
    }

    public double getPoorConditionPct() {
        return poorConditionPct;
    }

    public double getConditionScore() {
        return conditionScore;
    }
}
