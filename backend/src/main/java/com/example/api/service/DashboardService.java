package com.example.api.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.api.dto.DashboardDTO;
import com.example.api.model.ScatterplotData;
import com.example.api.repository.ScatterplotRepository;

@Service
public class DashboardService {

  private final ScatterplotRepository repo;

  public DashboardService(ScatterplotRepository repo) {
    this.repo = repo;
  }

  public DashboardDTO getSummary(String geo, String facilityType) {
    List<ScatterplotData> rows = loadRows(geo, facilityType);

    if (rows.isEmpty()) {
      return new DashboardDTO(0, 0.0, 0.0);
    }

    long totalFacilities = rows.size();

    double poorConditionPct = rows.stream()
      .filter(r -> r.getValuePct() != null)
      .filter(r -> "Poor".equals(r.getConditionRating())
        || "Very poor".equals(r.getConditionRating()))
      .mapToDouble(r -> r.getValuePct().doubleValue())
      .average()
      .orElse(0.0);

    double accessiblePct = rows.stream()
      .filter(r -> r.getValuePct() != null)
      .filter(r -> "Good".equals(r.getConditionRating())
        || "Very good".equals(r.getConditionRating())
        || "Fair".equals(r.getConditionRating()))
      .mapToDouble(r -> r.getValuePct().doubleValue())
      .average()
      .orElse(0.0);

    return new DashboardDTO(
      totalFacilities,
      round(accessiblePct),
      round(poorConditionPct)
    );
  }

  private List<ScatterplotData> loadRows(String geo, String facilityType) {
    if (geo != null && facilityType != null) {
      return repo.findByGeoAndFacilityType(geo, facilityType);
    }
    if (geo != null) {
      return repo.findByGeo(geo);
    }
    if (facilityType != null) {
      return repo.findByFacilityType(facilityType);
    }
    return repo.findAll();
  }

  private double round(double value) {
    return BigDecimal.valueOf(value).setScale(2, RoundingMode.HALF_UP).doubleValue();
  }
}