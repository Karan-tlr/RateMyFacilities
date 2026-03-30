package com.example.api.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.api.dto.ScatterPointDTO;
import com.example.api.service.ScatterplotService;

@RestController
@RequestMapping("/api/scatterplot")
public class ScatterplotController {

  private final ScatterplotService scatterplotService;

  public ScatterplotController(ScatterplotService scatterplotService) {
    this.scatterplotService = scatterplotService;
  }

  // Returns selectable x/y axis variables
  @GetMapping("/variables")
  public Map<String, String> getVariables() {
    return scatterplotService.getAvailableVariables();
  }

  // Returns distinct values for filter dropdowns
  @GetMapping("/filters/geo")
  public List<String> getGeoOptions() {
    return scatterplotService.getDistinctGeo();
  }

  @GetMapping("/filters/facility-type")
  public List<String> getFacilityTypeOptions() {
    return scatterplotService.getDistinctFacilityType();
  }

  // Main scatter endpoint — user picks x, y, and optional filters
  @GetMapping("/points")
  public List<ScatterPointDTO> getScatterPoints(
      @RequestParam(defaultValue = "ref_date") String x,
      @RequestParam(defaultValue = "value_pct") String y,
      @RequestParam(required = false) String geo,
      @RequestParam(required = false) String facilityType,
      @RequestParam(required = false) Integer year
  ) {
    return scatterplotService.getScatterPoints(x, y, geo, facilityType, year);
  }
}