package com.example.api.service;

import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.api.dto.ScatterPointDTO;
import com.example.api.model.ScatterplotData;
import com.example.api.repository.ScatterplotRepository;

@Service
public class ScatterplotService {

  private final ScatterplotRepository repo;

  private static final Map<String, String> VARIABLE_MAP = Map.of(
      "ref_date", "Year",
      "value_pct", "Value (%)",
      "condition_rating", "Condition Rating (1=Very poor to 5=Very good)"
  );

  private static final Map<String, Double> CONDITION_ORDINAL = Map.of(
      "Very poor", 1.0,
      "Poor", 2.0,
      "Fair", 3.0,
      "Good", 4.0,
      "Very good", 5.0
  );

  public ScatterplotService(ScatterplotRepository repo) {
    this.repo = repo;
  }

  public Map<String, String> getAvailableVariables() {
    return VARIABLE_MAP;
  }

  public List<String> getDistinctGeo() {
    return repo.findDistinctGeo();
  }

  public List<String> getDistinctFacilityType() {
    return repo.findDistinctFacilityType();
  }

  public List<ScatterPointDTO> getScatterPoints(
    String x, String y, String geo, String facilityType) {
  return getScatterPoints(x, y, geo, facilityType, null);
  }

  public List<ScatterPointDTO> getScatterPoints(
      String x, String y, String geo, String facilityType, Integer year) {
    if (!VARIABLE_MAP.containsKey(x) || !VARIABLE_MAP.containsKey(y)) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid variable");
    }

    List<ScatterplotData> rows;
    if (geo != null && facilityType != null) {
      rows = repo.findByGeoAndFacilityType(geo, facilityType);
    }
    else if (geo != null) {
      rows = repo.findByGeo(geo);
    }
    else if (facilityType != null) {
      rows = repo.findByFacilityType(facilityType);
    }
    else {
      rows = repo.findAll();
    }

    Function<ScatterplotData, Double> xFn = mapperFor(x);
    Function<ScatterplotData, Double> yFn = mapperFor(y);

    return rows.stream()
        .filter(r -> year == null || Objects.equals(r.getRefDate(), year))
        .filter(r -> xFn.apply(r) != null && yFn.apply(r) != null)
        .map(r -> new ScatterPointDTO(r.getGeo(), xFn.apply(r), yFn.apply(r), r.getRefDate()))
        .toList();
  }

  private Function<ScatterplotData, Double> mapperFor(String variable) {
    return switch (variable) {
      case "ref_date" ->
          r -> r.getRefDate() != null ? r.getRefDate().doubleValue() : null;
      case "value_pct" ->
          r -> r.getValuePct() != null ? r.getValuePct().doubleValue() : null;
      case "condition_rating" ->
          r -> CONDITION_ORDINAL.get(r.getConditionRating());
      default ->
          throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown variable");
    };
  }
}